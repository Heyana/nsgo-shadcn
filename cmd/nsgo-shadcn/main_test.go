package main

import (
	"bytes"
	"encoding/json"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"testing"
)

func TestInitAddDiffAndUpdate(t *testing.T) {
	tmp := t.TempDir()

	if err := run([]string{"init", "--dir", tmp}); err != nil {
		t.Fatalf("init failed: %v", err)
	}
	if _, err := os.Stat(filepath.Join(tmp, "components.json")); err != nil {
		t.Fatalf("expected components.json after init: %v", err)
	}
	if err := run([]string{"add", "--dir", tmp, "data-table", "menubar", "form"}); err != nil {
		t.Fatalf("add failed: %v", err)
	}

	// Verify dependency resolution
	for _, rel := range []string{
		"ui/data-table.tsx",
		"ui/input.tsx",
		"ui/checkbox.tsx",
		"ui/pagination.tsx",
		"ui/empty.tsx",
		"ui/menubar.tsx",
		"ui/dropdown-menu.tsx",
		"ui/kbd.tsx",
		"ui/form.tsx",
		"ui/label.tsx",
		"ui/index.ts",
	} {
		if _, err := os.Stat(filepath.Join(tmp, rel)); err != nil {
			t.Fatalf("expected %s after add: %v", rel, err)
		}
	}

	// 1. Simulate an unmodified outdated component: safe update MUST upgrade it without --force
	outdatedTarget := filepath.Join(tmp, "ui/kbd.tsx")
	latestKbd, err := os.ReadFile(outdatedTarget)
	if err != nil {
		t.Fatal(err)
	}
	oldKbd := []byte("// older upstream version\n")
	if err := os.WriteFile(outdatedTarget, oldKbd, 0o644); err != nil {
		t.Fatal(err)
	}
	lock := loadLockfile(tmp)
	lock.Files["ui/kbd.tsx"] = hashBytes(oldKbd)
	if err := saveLockfile(tmp, lock); err != nil {
		t.Fatal(err)
	}

	// 2. Simulate a locally modified component: safe update MUST preserve local edits
	target := filepath.Join(tmp, "ui/label.tsx")
	orig, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	modified := append(append([]byte(nil), orig...), []byte("\n// custom\n")...)
	if err := os.WriteFile(target, modified, 0o644); err != nil {
		t.Fatal(err)
	}
	if err := run([]string{"diff", "--dir", tmp}); err != nil {
		t.Fatalf("diff failed: %v", err)
	}
	if err := run([]string{"update", "--dir", tmp}); err != nil {
		t.Fatalf("safe update failed: %v", err)
	}
	afterKbd, err := os.ReadFile(outdatedTarget)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(latestKbd, afterKbd) {
		t.Fatalf("safe update should upgrade unmodified outdated ui/kbd.tsx without --force")
	}
	afterSafe, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(modified, afterSafe) {
		t.Fatalf("safe update should preserve locally modified ui/label.tsx")
	}

	if err := run([]string{"update", "--dir", tmp, "--force"}); err != nil {
		t.Fatalf("force update failed: %v", err)
	}
	restored, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(orig, restored) {
		t.Fatalf("update --force did not restore ui/label.tsx")
	}

	// Verify official shadcn/ui v4 registry JSON schema
	regOut := filepath.Join(tmp, "registry.json")
	if err := run([]string{"registry", "--out", regOut}); err != nil {
		t.Fatalf("registry export failed: %v", err)
	}
	rawReg, err := os.ReadFile(regOut)
	if err != nil {
		t.Fatal(err)
	}
	var parsed struct {
		Schema   string `json:"$schema"`
		Name     string `json:"name"`
		Homepage string `json:"homepage"`
		Items    []struct {
			Name  string `json:"name"`
			Type  string `json:"type"`
			Files []struct {
				Path string `json:"path"`
				Type string `json:"type"`
			} `json:"files"`
		} `json:"items"`
	}
	if err := json.Unmarshal(rawReg, &parsed); err != nil {
		t.Fatalf("invalid registry.json: %v", err)
	}
	if parsed.Homepage == "" {
		t.Fatalf("expected non-empty homepage in registry.json")
	}
	if len(parsed.Items) != 64 {
		t.Fatalf("expected 64 registry items, got %d", len(parsed.Items))
	}
	if len(parsed.Items[0].Files) == 0 || parsed.Items[0].Files[0].Path == "" || parsed.Items[0].Files[0].Type != "registry:ui" {
		t.Fatalf("expected object files entry with path & type in registry.json, got %+v", parsed.Items[0].Files)
	}
}

func TestCustomComponentsJsonAliases(t *testing.T) {
	tmp := t.TempDir()
	customCfg := `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york-v4",
  "baseColor": "zinc",
  "aliases": {
    "ui": "components/ui",
    "lib": "shared/lib",
    "theme": "shared/theme"
  }
}
`
	if err := os.WriteFile(filepath.Join(tmp, "components.json"), []byte(customCfg), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := run([]string{"init", "--dir", tmp}); err != nil {
		t.Fatalf("init with custom aliases failed: %v", err)
	}
	if err := run([]string{"add", "--dir", tmp, "button"}); err != nil {
		t.Fatalf("add with custom aliases failed: %v", err)
	}
	for _, rel := range []string{
		"components/ui/button.tsx",
		"components/ui/index.ts",
		"shared/lib/utils.ts",
		"shared/theme/tokens.ts",
	} {
		if _, err := os.Stat(filepath.Join(tmp, rel)); err != nil {
			t.Fatalf("expected custom alias file %s: %v", rel, err)
		}
	}
	btnSrc, err := os.ReadFile(filepath.Join(tmp, "components/ui/button.tsx"))
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Contains(btnSrc, []byte(`"../../shared/lib/utils"`)) || !bytes.Contains(btnSrc, []byte(`"../../shared/theme/tokens"`)) {
		t.Fatalf("expected rewritten relative imports in components/ui/button.tsx, got:\n%s", string(btnSrc[:min(len(btnSrc), 400)]))
	}
	if err := run([]string{"diff", "--dir", tmp}); err != nil {
		t.Fatalf("diff with custom aliases failed: %v", err)
	}
}

func TestAddAll64AndRegistrySync(t *testing.T) {
	if len(catalog) != 64 {
		t.Fatalf("expected 64 components in catalog, got %d", len(catalog))
	}
	tmp := t.TempDir()
	if err := run([]string{"add", "--dir", tmp, "--all"}); err != nil {
		t.Fatalf("add --all failed: %v", err)
	}
	for _, c := range catalog {
		if _, err := os.Stat(filepath.Join(tmp, "ui", c.Name+".tsx")); err != nil {
			t.Fatalf("missing component %s: %v", c.Name, err)
		}
	}

	repoRoot := filepath.Join("..", "..")
	for _, c := range catalog {
		rootBytes, err := os.ReadFile(filepath.Join(repoRoot, "ui", c.Name+".tsx"))
		if err != nil {
			t.Fatalf("read root ui/%s.tsx: %v", c.Name, err)
		}
		regBytes, err := registryFS.ReadFile("registry/ui/" + c.Name + ".tsx")
		if err != nil {
			t.Fatalf("read registry ui/%s.tsx: %v", c.Name, err)
		}
		if !bytes.Equal(rootBytes, regBytes) {
			t.Errorf("registry/ui/%s.tsx is out of sync with ui/%s.tsx", c.Name, c.Name)
		}
	}
	for _, core := range []struct{ rootRel, regPath string }{
		{"lib/utils.ts", "registry/lib/utils.ts"},
		{"lib/icons.tsx", "registry/lib/icons.tsx"},
		{"lib/motion.tsx", "registry/lib/motion.tsx"},
		{"theme/tokens.ts", "registry/theme/tokens.ts"},
	} {
		rootBytes, err := os.ReadFile(filepath.Join(repoRoot, core.rootRel))
		if err != nil {
			t.Fatalf("read root %s: %v", core.rootRel, err)
		}
		regBytes, err := registryFS.ReadFile(core.regPath)
		if err != nil {
			t.Fatalf("read %s: %v", core.regPath, err)
		}
		if !bytes.Equal(rootBytes, regBytes) {
			t.Errorf("%s is out of sync with %s", core.regPath, core.rootRel)
		}
	}
}

func TestUnifiedDiffShiftedLines(t *testing.T) {
	base := "line1\nline2\nline3\nline4"
	local := "header\nline1\nline2\nline3\nline4"
	ops := computeUnifiedDiff(base, local)
	added, removed := 0, 0
	for _, op := range ops {
		if op.kind == '+' {
			added++
		} else if op.kind == '-' {
			removed++
		}
	}
	if added != 1 || removed != 0 {
		t.Fatalf("expected 1 added and 0 removed line for top insertion, got +%d -%d", added, removed)
	}
}

func TestComponentsJsonOfficialSchema(t *testing.T) {
	tmp := t.TempDir()
	if err := run([]string{"init", "--dir", tmp}); err != nil {
		t.Fatalf("init failed: %v", err)
	}
	raw, err := os.ReadFile(filepath.Join(tmp, "components.json"))
	if err != nil {
		t.Fatal(err)
	}
	var parsed ComponentsConfig
	if err := json.Unmarshal(raw, &parsed); err != nil {
		t.Fatalf("invalid components.json: %v", err)
	}
	if parsed.Tailwind.BaseColor != "zinc" || !parsed.Tailwind.CSSVariables {
		t.Fatalf("expected official tailwind.baseColor=zinc & cssVariables=true, got %+v", parsed.Tailwind)
	}
	if parsed.Aliases["components"] == "" || parsed.Aliases["utils"] == "" {
		t.Fatalf("expected official aliases.components and aliases.utils, got %+v", parsed.Aliases)
	}
}

func TestCatalogDepsMatchImports(t *testing.T) {
	repoRoot := filepath.Join("..", "..")
	importRe := regexp.MustCompile(`from\s+["']\./([a-z0-9-]+)["']`)

	for _, c := range catalog {
		raw, err := os.ReadFile(filepath.Join(repoRoot, "ui", c.Name+".tsx"))
		if err != nil {
			t.Fatalf("read ui/%s.tsx: %v", c.Name, err)
		}
		var actual []string
		for _, m := range importRe.FindAllStringSubmatch(string(raw), -1) {
			dep := m[1]
			if dep != c.Name && !slices.Contains(actual, dep) {
				actual = append(actual, dep)
			}
		}
		slices.Sort(actual)
		declared := append([]string(nil), c.Deps...)
		slices.Sort(declared)
		if !slices.Equal(actual, declared) {
			t.Errorf("component %q deps mismatch: catalog has %v, imports require %v", c.Name, declared, actual)
		}
	}
}
