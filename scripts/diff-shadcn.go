//go:build ignore

// Command diff-shadcn compares local nsgo-shadcn ui/*.tsx components against
// upstream official shadcn-ui/ui (apps/v4/registry/new-york-v4/ui) and writes
// a machine-generated parity & API diff report to SHADCN_DIFF.md.
//
// Usage:
//
//	go run ./scripts/diff-shadcn.go
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"slices"
	"sort"
	"strings"
	"sync"
	"time"
)

const (
	upstreamContentsAPI = "https://api.github.com/repos/shadcn-ui/ui/contents/apps/v4/registry/new-york-v4/ui"
	upstreamRawBase     = "https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/registry/new-york-v4/ui/"
)

type ghFile struct {
	Name        string `json:"name"`
	DownloadURL string `json:"download_url"`
}

type compAnalysis struct {
	Name     string
	Exports  []string
	Variants []string
	Sizes    []string
}

var (
	reExportDecl  = regexp.MustCompile(`(?m)^export\s+(?:async\s+)?(?:function|const|class)\s+([A-Z][A-Za-z0-9_]*)`)
	reExportBlock = regexp.MustCompile(`(?s)export\s*\{([^}]+)\}`)
	reIdent       = regexp.MustCompile(`^([A-Za-z_][A-Za-z0-9_]*)(?:\s+as\s+([A-Za-z_][A-Za-z0-9_]*))?$`)
	reVariantBlk  = regexp.MustCompile(`(?s)\bvariant\s*:\s*\{([^}]+)\}`)
	reSizeBlk     = regexp.MustCompile(`(?s)\bsize\s*:\s*\{([^}]+)\}`)
	reObjKey      = regexp.MustCompile(`(?m)^\s*["']?([a-zA-Z0-9_-]+)["']?\s*:\s`)
)

func analyzeTSX(name, src string) compAnalysis {
	expSet := map[string]bool{}
	for _, m := range reExportDecl.FindAllStringSubmatch(src, -1) {
		expSet[m[1]] = true
	}
	for _, blk := range reExportBlock.FindAllStringSubmatch(src, -1) {
		for _, raw := range strings.Split(blk[1], ",") {
			item := strings.TrimSpace(raw)
			if item == "" || strings.HasPrefix(item, "type ") {
				continue
			}
			if m := reIdent.FindStringSubmatch(item); m != nil {
				sym := m[1]
				if m[2] != "" {
					sym = m[2]
				}
				if len(sym) > 0 && sym[0] >= 'A' && sym[0] <= 'Z' {
					expSet[sym] = true
				}
			}
		}
	}
	var exports []string
	for k := range expSet {
		exports = append(exports, k)
	}
	sort.Strings(exports)

	extractKeys := func(re *regexp.Regexp) []string {
		keySet := map[string]bool{}
		for _, blk := range re.FindAllStringSubmatch(src, -1) {
			for _, km := range reObjKey.FindAllStringSubmatch(blk[1], -1) {
				keySet[km[1]] = true
			}
		}
		var out []string
		for k := range keySet {
			out = append(out, k)
		}
		sort.Strings(out)
		return out
	}

	return compAnalysis{
		Name:     name,
		Exports:  exports,
		Variants: extractKeys(reVariantBlk),
		Sizes:    extractKeys(reSizeBlk),
	}
}

func resolveGitHubToken() string {
	if tok := strings.TrimSpace(os.Getenv("GITHUB_TOKEN")); tok != "" {
		return tok
	}
	if out, err := exec.Command("gh", "auth", "token").Output(); err == nil {
		return strings.TrimSpace(string(out))
	}
	return ""
}

func httpGet(client *http.Client, token, url string) ([]byte, error) {
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("User-Agent", "nsgo-shadcn-diff-script")
	if token != "" && strings.Contains(url, "api.github.com") {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		return nil, fmt.Errorf("HTTP %d for %s", resp.StatusCode, url)
	}
	return io.ReadAll(resp.Body)
}

func diffSlices(want, got []string) (matched, missing, extra []string) {
	for _, w := range want {
		if slices.Contains(got, w) {
			matched = append(matched, w)
		} else {
			missing = append(missing, w)
		}
	}
	for _, g := range got {
		if !slices.Contains(want, g) {
			extra = append(extra, g)
		}
	}
	return
}

func main() {
	client := &http.Client{Timeout: 20 * time.Second}
	token := resolveGitHubToken()

	rawList, err := httpGet(client, token, upstreamContentsAPI)
	if err != nil {
		fmt.Fprintf(os.Stderr, "fetch upstream list failed: %v\n", err)
		os.Exit(1)
	}
	var ghFiles []ghFile
	if err := json.Unmarshal(rawList, &ghFiles); err != nil {
		fmt.Fprintf(os.Stderr, "decode upstream list failed: %v\n", err)
		os.Exit(1)
	}

	var upstreamNames []string
	for _, f := range ghFiles {
		if strings.HasSuffix(f.Name, ".tsx") {
			upstreamNames = append(upstreamNames, strings.TrimSuffix(f.Name, ".tsx"))
		}
	}
	sort.Strings(upstreamNames)

	localFiles, err := filepath.Glob("ui/*.tsx")
	if err != nil {
		fmt.Fprintf(os.Stderr, "glob local ui/*.tsx failed: %v\n", err)
		os.Exit(1)
	}
	localMap := map[string]compAnalysis{}
	var localNames []string
	for _, fp := range localFiles {
		name := strings.TrimSuffix(filepath.Base(fp), ".tsx")
		b, err := os.ReadFile(fp)
		if err != nil {
			fmt.Fprintf(os.Stderr, "read %s: %v\n", fp, err)
			os.Exit(1)
		}
		localMap[name] = analyzeTSX(name, string(b))
		localNames = append(localNames, name)
	}
	sort.Strings(localNames)

	matchedFiles, missingFiles, extraLocalFiles := diffSlices(upstreamNames, localNames)
	upstreamMap := map[string]compAnalysis{}
	var mu sync.Mutex
	var wg sync.WaitGroup
	sem := make(chan struct{}, 8)

	for _, name := range matchedFiles {
		wg.Add(1)
		go func(n string) {
			defer wg.Done()
			sem <- struct{}{}
			defer func() { <-sem }()
			b, err := httpGet(client, token, upstreamRawBase+n+".tsx")
			if err != nil {
				fmt.Fprintf(os.Stderr, "warn: fetch %s.tsx: %v\n", n, err)
				return
			}
			a := analyzeTSX(n, string(b))
			mu.Lock()
			upstreamMap[n] = a
			mu.Unlock()
		}(name)
	}
	wg.Wait()

	var sb strings.Builder
	fmt.Fprintf(&sb, "# shadcn/ui Parity & Diff Report\n\n")
	fmt.Fprintf(&sb, "Generated by `go run ./scripts/diff-shadcn.go` on %s against upstream `shadcn-ui/ui` (`apps/v4/registry/new-york-v4/ui`).\n\n", time.Now().Format("2006-01-02 15:04:05"))

	fmt.Fprintf(&sb, "## Summary\n\n")
	fmt.Fprintf(&sb, "- **Upstream `shadcn/ui` v4 UI files**: %d\n", len(upstreamNames))
	fmt.Fprintf(&sb, "- **Local `nsgo-shadcn` UI files**: %d\n", len(localNames))
	fmt.Fprintf(&sb, "- **Matched component files**: %d / %d (%.1f%%)\n", len(matchedFiles), len(upstreamNames), float64(len(matchedFiles))*100/float64(len(upstreamNames)))
	fmt.Fprintf(&sb, "- **Missing upstream components (%d)**: `%s`\n", len(missingFiles), strings.Join(missingFiles, "`, `"))
	fmt.Fprintf(&sb, "- **Local-only / renamed components (%d)**: `%s`\n\n", len(extraLocalFiles), strings.Join(extraLocalFiles, "`, `"))

	totalUpExports, totalMatchedExports := 0, 0
	exactExportMatches := 0

	fmt.Fprintf(&sb, "## Component-by-Component API & Variant Diff\n\n")
	fmt.Fprintf(&sb, "| Component | Upstream Exports | Matched | Missing Upstream Exports | Variant / Size Diff |\n")
	fmt.Fprintf(&sb, "| :--- | :---: | :---: | :--- | :--- |\n")

	for _, name := range matchedFiles {
		up := upstreamMap[name]
		loc := localMap[name]
		mExp, missExp, _ := diffSlices(up.Exports, loc.Exports)
		totalUpExports += len(up.Exports)
		totalMatchedExports += len(mExp)
		if len(missExp) == 0 && len(up.Exports) > 0 {
			exactExportMatches++
		}

		missStr := "—"
		if len(missExp) > 0 {
			missStr = "`" + strings.Join(missExp, "`, `") + "`"
		}

		var vDiffs []string
		_, missVar, extraVar := diffSlices(up.Variants, loc.Variants)
		if len(missVar) > 0 {
			vDiffs = append(vDiffs, "missing variant: `"+strings.Join(missVar, "`, `")+"`")
		}
		if len(extraVar) > 0 {
			vDiffs = append(vDiffs, "extra variant: `"+strings.Join(extraVar, "`, `")+"`")
		}
		_, missSize, extraSize := diffSlices(up.Sizes, loc.Sizes)
		if len(missSize) > 0 {
			vDiffs = append(vDiffs, "missing size: `"+strings.Join(missSize, "`, `")+"`")
		}
		if len(extraSize) > 0 {
			vDiffs = append(vDiffs, "extra size: `"+strings.Join(extraSize, "`, `")+"`")
		}
		vStr := "—"
		if len(vDiffs) > 0 {
			vStr = strings.Join(vDiffs, "; ")
		}

		fmt.Fprintf(&sb, "| `%s` | %d | %d | %s | %s |\n", name, len(up.Exports), len(mExp), missStr, vStr)
	}

	fmt.Fprintf(&sb, "\n## Export Parity Score\n\n")
	fmt.Fprintf(&sb, "- **Matched exported component symbols**: %d / %d (%.1f%%)\n", totalMatchedExports, totalUpExports, float64(totalMatchedExports)*100/float64(max(1, totalUpExports)))
	fmt.Fprintf(&sb, "- **100%% export-complete components**: %d / %d\n", exactExportMatches, len(matchedFiles))

	if err := os.WriteFile("SHADCN_DIFF.md", []byte(sb.String()), 0644); err != nil {
		fmt.Fprintf(os.Stderr, "write SHADCN_DIFF.md: %v\n", err)
		os.Exit(1)
	}

	fmt.Printf("Wrote SHADCN_DIFF.md\n")
	fmt.Printf("Matched files: %d/%d (%.1f%%)\n", len(matchedFiles), len(upstreamNames), float64(len(matchedFiles))*100/float64(len(upstreamNames)))
	fmt.Printf("Matched exports: %d/%d (%.1f%%), 100%% export-complete: %d/%d\n",
		totalMatchedExports, totalUpExports, float64(totalMatchedExports)*100/float64(max(1, totalUpExports)), exactExportMatches, len(matchedFiles))
	fmt.Printf("Missing upstream files (%d): %s\n", len(missingFiles), strings.Join(missingFiles, ", "))
	fmt.Printf("Local-only files (%d): %s\n", len(extraLocalFiles), strings.Join(extraLocalFiles, ", "))
}
