// Command nsgo-shadcn is a zero-dependency copy-into-app CLI for NSGo TSX shadcn/ui components.
package main

import (
	"bytes"
	"crypto/sha256"
	"embed"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
)

const version = "v1.2.0"

//go:embed registry/lib/*.ts registry/lib/*.tsx registry/theme/*.ts registry/ui/*.tsx registry/ui/*.ts
var registryFS embed.FS

type componentSpec struct {
	Name        string
	Category    string
	Description string
	Deps        []string
}

type TailwindConfig struct {
	BaseColor    string `json:"baseColor"`
	CSSVariables bool   `json:"cssVariables"`
}

type ComponentsConfig struct {
	Schema      string            `json:"$schema,omitempty"`
	Style       string            `json:"style"`
	RSC         bool              `json:"rsc"`
	TSX         bool              `json:"tsx"`
	Tailwind    TailwindConfig    `json:"tailwind"`
	IconLibrary string            `json:"iconLibrary,omitempty"`
	BaseColor   string            `json:"baseColor,omitempty"`
	Aliases     map[string]string `json:"aliases"`
}

type Lockfile struct {
	Version string            `json:"version"`
	Files   map[string]string `json:"files"`
}

const lockfileName = ".nsgo-shadcn.lock.json"

func defaultConfig() ComponentsConfig {
	return ComponentsConfig{
		Schema:      "https://ui.shadcn.com/schema.json",
		Style:       "new-york-v4",
		RSC:         false,
		TSX:         true,
		Tailwind:    TailwindConfig{BaseColor: "zinc", CSSVariables: true},
		IconLibrary: "nsgo",
		Aliases: map[string]string{
			"components": "ui",
			"utils":      "lib/utils",
			"ui":         "ui",
			"lib":        "lib",
			"theme":      "theme",
		},
	}
}

func aliasDir(cfg ComponentsConfig, key, fallback string) string {
	if v := strings.TrimSpace(cfg.Aliases[key]); v != "" {
		return filepath.Clean(v)
	}
	return fallback
}

func loadConfig(dir string) ComponentsConfig {
	cfg := defaultConfig()
	data, err := os.ReadFile(filepath.Join(dir, "components.json"))
	if err != nil {
		return cfg
	}
	var parsed ComponentsConfig
	if err := json.Unmarshal(data, &parsed); err != nil {
		return cfg
	}
	if parsed.Style != "" {
		cfg.Style = parsed.Style
	}
	if parsed.Tailwind.BaseColor != "" {
		cfg.Tailwind.BaseColor = parsed.Tailwind.BaseColor
	} else if parsed.BaseColor != "" {
		cfg.Tailwind.BaseColor = parsed.BaseColor
	}
	if parsed.IconLibrary != "" {
		cfg.IconLibrary = parsed.IconLibrary
	}
	for k, v := range parsed.Aliases {
		if strings.TrimSpace(v) != "" {
			cfg.Aliases[k] = v
		}
	}
	return cfg
}

func writeConfig(dir string, cfg ComponentsConfig, overwrite bool) (bool, error) {
	dst := filepath.Join(dir, "components.json")
	if !overwrite {
		if _, err := os.Stat(dst); err == nil {
			return false, nil
		}
	}
	data, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return false, err
	}
	data = append(data, '\n')
	if err := os.WriteFile(dst, data, 0o644); err != nil {
		return false, err
	}
	return true, nil
}

func hashBytes(b []byte) string {
	sum := sha256.Sum256(b)
	return hex.EncodeToString(sum[:])
}

func loadLockfile(dir string) Lockfile {
	lock := Lockfile{
		Version: version,
		Files:   map[string]string{},
	}
	data, err := os.ReadFile(filepath.Join(dir, lockfileName))
	if err != nil {
		return lock
	}
	var parsed Lockfile
	if err := json.Unmarshal(data, &parsed); err != nil {
		return lock
	}
	if parsed.Files != nil {
		lock.Files = parsed.Files
	}
	if parsed.Version != "" {
		lock.Version = parsed.Version
	}
	return lock
}

func saveLockfile(dir string, lock Lockfile) error {
	lock.Version = version
	data, err := json.MarshalIndent(lock, "", "  ")
	if err != nil {
		return err
	}
	data = append(data, '\n')
	return os.WriteFile(filepath.Join(dir, lockfileName), data, 0o644)
}

var catalog = []componentSpec{
	{Name: "button", Category: "Actions", Description: "Interactive button with 6 shadcn variants and 8 sizes"},
	{Name: "toggle", Category: "Actions", Description: "Two-state pressable toggle button"},
	{Name: "toggle-group", Category: "Actions", Description: "Single or multi-select toggle button group"},
	{Name: "badge", Category: "Display", Description: "Compact status badge with semantic variants"},
	{Name: "card", Category: "Display", Description: "Composable Card, Header, Title, Description, Content, Footer"},
	{Name: "avatar", Category: "Display", Description: "Circular avatar with image and fallback initials"},
	{Name: "kbd", Category: "Display", Description: "Keyboard shortcut keycap indicator"},
	{Name: "aspect-ratio", Category: "Display", Description: "Fixed aspect-ratio container for media & preview cards"},
	{Name: "carousel", Category: "Display", Description: "Multi-slide showcase with indicators and spring motion"},
	{Name: "chart", Category: "Data", Description: "Pure TSX theme-aware BarChart with interactive bars"},
	{Name: "table", Category: "Data", Description: "Composable Table, Header, Body, Footer, Row, Head, Cell"},
	{Name: "data-table", Category: "Data", Description: "Searchable, sortable, selectable, paginated DataTable", Deps: []string{"input", "checkbox", "pagination", "empty"}},
	{Name: "separator", Category: "Layout", Description: "Horizontal or vertical hairline divider"},
	{Name: "accordion", Category: "Layout", Description: "Collapsible single/multi accordion with spring animation"},
	{Name: "collapsible", Category: "Layout", Description: "Expandable section with spring layout animation"},
	{Name: "scroll-area", Category: "Layout", Description: "Styled scrollable container wrapping nsgo Scroll"},
	{Name: "sidebar", Category: "Layout", Description: "Collapsible desktop/workspace sidebar navigation shell"},
	{Name: "resizable", Category: "Layout", Description: "Interactive split-pane workspace container"},
	{Name: "skeleton", Category: "Feedback", Description: "Loading placeholder block"},
	{Name: "progress", Category: "Feedback", Description: "Reactive progress bar with smooth width transitions"},
	{Name: "alert", Category: "Feedback", Description: "Inline callout banner with semantic variants"},
	{Name: "toast", Category: "Feedback", Description: "Imperative toast() queue and Toaster overlay"},
	{Name: "empty", Category: "Feedback", Description: "Structured empty state placeholder with action slot"},
	{Name: "input", Category: "Forms", Description: "Styled text input wrapping nsgo/base Input"},
	{Name: "textarea", Category: "Forms", Description: "Multiline text input wrapping nsgo/base Input"},
	{Name: "label", Category: "Forms", Description: "Accessible form label with required indicator"},
	{Name: "form", Category: "Forms", Description: "Signal-based createForm state, validators and FormField", Deps: []string{"label"}},
	{Name: "switch", Category: "Forms", Description: "Tactile toggle switch with spring thumb transition"},
	{Name: "checkbox", Category: "Forms", Description: "Accessible checkbox with checkmark indicator"},
	{Name: "radio-group", Category: "Forms", Description: "Context-backed single-choice radio group"},
	{Name: "select", Category: "Forms", Description: "Composable & shorthand option picker with descriptions"},
	{Name: "combobox", Category: "Forms", Description: "Searchable select picker with live filtering"},
	{Name: "slider", Category: "Forms", Description: "Interactive range slider with tactile stops and controls"},
	{Name: "input-otp", Category: "Forms", Description: "Segmented one-time passcode input"},
	{Name: "calendar", Category: "Date", Description: "Zero-dependency interactive month calendar grid"},
	{Name: "date-picker", Category: "Date", Description: "Date input trigger with floating Calendar dialog", Deps: []string{"calendar"}},
	{Name: "tabs", Category: "Navigation", Description: "Context-backed reactive tabs with spring layout"},
	{Name: "breadcrumb", Category: "Navigation", Description: "Hierarchical breadcrumb trail with separators"},
	{Name: "pagination", Category: "Navigation", Description: "Page navigation bar with prev/next controls"},
	{Name: "menubar", Category: "Navigation", Description: "Desktop-style top menu bar with dropdown menus", Deps: []string{"dropdown-menu"}},
	{Name: "dialog", Category: "Overlays", Description: "Modal dialog wrapping nsgo/base Dialog"},
	{Name: "alert-dialog", Category: "Overlays", Description: "Confirmation modal + native AlertDialog helper", Deps: []string{"dialog", "button"}},
	{Name: "sheet", Category: "Overlays", Description: "Slide-in side/bottom drawer wrapping nsgo/base Dialog"},
	{Name: "drawer", Category: "Overlays", Description: "Mobile-first bottom drawer with drag handle & safe area"},
	{Name: "popover", Category: "Overlays", Description: "Composable & anchored popover card overlay"},
	{Name: "tooltip", Category: "Overlays", Description: "Native floating hover tooltip wrapping nsgo/base Tooltip"},
	{Name: "hover-card", Category: "Overlays", Description: "Floating rich preview card on hover via nsgo/base HoverCard"},
	{Name: "command", Category: "Overlays", Description: "Searchable ⌘K command palette dialog", Deps: []string{"kbd"}},
	{Name: "dropdown-menu", Category: "Overlays", Description: "Action menu with shortcuts, checkables and separators", Deps: []string{"kbd"}},
	{Name: "context-menu", Category: "Overlays", Description: "Long-press / right-click context menu with shortcuts", Deps: []string{"kbd", "dropdown-menu"}},
	{Name: "button-group", Category: "Actions", Description: "Groups related buttons and text segments with shared borders"},
	{Name: "spinner", Category: "Feedback", Description: "Minimal animated loading indicator"},
	{Name: "sonner", Category: "Feedback", Description: "Sonner-compatible Toaster & toast API", Deps: []string{"toast"}},
	{Name: "field", Category: "Forms", Description: "Composable form field layout with label, description, and error", Deps: []string{"label"}},
	{Name: "input-group", Category: "Forms", Description: "Input container with inline addons and compact buttons", Deps: []string{"textarea"}},
	{Name: "native-select", Category: "Forms", Description: "Lightweight native-backed select control", Deps: []string{"select"}},
	{Name: "item", Category: "Display", Description: "Versatile list row with media, title, description, and actions"},
	{Name: "navigation-menu", Category: "Navigation", Description: "Top-level navigation bar with expandable content panels"},
	{Name: "direction", Category: "Layout", Description: "LTR / RTL layout direction context provider"},
	{Name: "attachment", Category: "Chat", Description: "Compact file and media attachment chip"},
	{Name: "bubble", Category: "Chat", Description: "Chat message bubble with 7 semantic variants"},
	{Name: "marker", Category: "Chat", Description: "Timeline divider and status marker for message threads"},
	{Name: "message", Category: "Chat", Description: "Structured conversation row with avatar, header, and footer"},
	{Name: "message-scroller", Category: "Chat", Description: "Scrollable message viewport with jump-to-latest button"},
}

func main() {
	if err := run(os.Args[1:]); err != nil {
		fmt.Fprintf(os.Stderr, "nsgo-shadcn: %v\n", err)
		os.Exit(1)
	}
}

func run(args []string) error {
	if len(args) == 0 {
		printUsage()
		return nil
	}
	switch args[0] {
	case "init":
		return runInit(args[1:])
	case "add":
		return runAdd(args[1:])
	case "diff":
		return runDiff(args[1:])
	case "update":
		return runUpdate(args[1:])
	case "list", "ls":
		return runList()
	case "registry":
		return runRegistry(args[1:])
	case "version", "-v", "--version":
		fmt.Printf("nsgo-shadcn %s (%d components)\n", version, len(catalog))
		return nil
	case "help", "-h", "--help":
		printUsage()
		return nil
	default:
		return fmt.Errorf("unknown command %q (run 'nsgo-shadcn help')", args[0])
	}
}

func printUsage() {
	fmt.Printf(`nsgo-shadcn %s — Copy-into-app shadcn/ui components for NSGo TSX (%d components)

Usage:
  nsgo-shadcn init [--dir .] [--overwrite]
  nsgo-shadcn add <component...> [--all] [--dir .] [--overwrite]
  nsgo-shadcn diff [--dir .]
  nsgo-shadcn update [--dir .] [--force]
  nsgo-shadcn registry [--out registry.json]
  nsgo-shadcn list
  nsgo-shadcn version
`, version, len(catalog))
}

func runList() error {
	fmt.Printf("Available NSGo TSX components (%d):\n\n", len(catalog))
	for _, c := range catalog {
		depNote := ""
		if len(c.Deps) > 0 {
			depNote = fmt.Sprintf(" [deps: %s]", strings.Join(c.Deps, ", "))
		}
		fmt.Printf("  %-18s %-12s %s%s\n", c.Name, "["+c.Category+"]", c.Description, depNote)
	}
	return nil
}

func coreFileSpecs(cfg ComponentsConfig) []struct{ regPath, relPath string } {
	libDir := aliasDir(cfg, "lib", "lib")
	themeDir := aliasDir(cfg, "theme", "theme")
	return []struct{ regPath, relPath string }{
		{"registry/lib/utils.ts", filepath.ToSlash(filepath.Join(libDir, "utils.ts"))},
		{"registry/lib/icons.tsx", filepath.ToSlash(filepath.Join(libDir, "icons.tsx"))},
		{"registry/lib/motion.tsx", filepath.ToSlash(filepath.Join(libDir, "motion.tsx"))},
		{"registry/theme/tokens.ts", filepath.ToSlash(filepath.Join(themeDir, "tokens.ts"))},
	}
}

func runInit(args []string) error {
	fsFlags := flag.NewFlagSet("init", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	overwrite := fsFlags.Bool("overwrite", false, "overwrite existing files")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	cfg := loadConfig(*dir)
	lock := loadLockfile(*dir)
	if _, err := writeConfig(*dir, cfg, *overwrite); err != nil {
		return err
	}
	if err := copyCoreFiles(*dir, cfg, &lock, *overwrite); err != nil {
		return err
	}
	uiRel := aliasDir(cfg, "ui", "ui")
	if err := os.MkdirAll(filepath.Join(*dir, uiRel), 0o755); err != nil {
		return err
	}
	if err := saveLockfile(*dir, lock); err != nil {
		return err
	}

	fmt.Printf("Initialized nsgo-shadcn %s in %s\n", version, *dir)
	fmt.Println("  + components.json")
	for _, f := range coreFileSpecs(cfg) {
		fmt.Printf("  + %s\n", f.relPath)
	}
	fmt.Printf("  + %s/\n", filepath.ToSlash(uiRel))
	fmt.Println("\nNext: run 'nsgo-shadcn add button card dialog' or 'nsgo-shadcn add --all'")
	return nil
}

func runAdd(args []string) error {
	fsFlags := flag.NewFlagSet("add", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	all := fsFlags.Bool("all", false, "install all components")
	overwrite := fsFlags.Bool("overwrite", false, "overwrite existing component files")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	requested := fsFlags.Args()
	if *all {
		requested = make([]string, 0, len(catalog))
		for _, c := range catalog {
			requested = append(requested, c.Name)
		}
	}
	if len(requested) == 0 {
		return fmt.Errorf("specify at least one component name or pass --all")
	}

	resolved, err := resolveComponents(requested)
	if err != nil {
		return err
	}

	cfg := loadConfig(*dir)
	lock := loadLockfile(*dir)
	if err := copyCoreFiles(*dir, cfg, &lock, *overwrite); err != nil {
		return err
	}

	uiRel := aliasDir(cfg, "ui", "ui")
	uiDir := filepath.Join(*dir, uiRel)
	if err := os.MkdirAll(uiDir, 0o755); err != nil {
		return err
	}

	for _, name := range resolved {
		srcPath := fmt.Sprintf("registry/ui/%s.tsx", name)
		relPath := filepath.ToSlash(filepath.Join(uiRel, name+".tsx"))
		dstPath := filepath.Join(*dir, filepath.FromSlash(relPath))
		wrote, data, err := copyEmbeddedComponent(cfg, srcPath, dstPath, *overwrite)
		if err != nil {
			return err
		}
		if wrote {
			lock.Files[relPath] = hashBytes(data)
			fmt.Printf("  + %s\n", relPath)
		} else {
			fmt.Printf("  = %s (exists, skipped; use --overwrite to replace)\n", relPath)
		}
	}

	if err := writeBarrelIndex(uiDir); err != nil {
		return err
	}
	if err := saveLockfile(*dir, lock); err != nil {
		return err
	}
	fmt.Printf("  ✓ updated %s (%d component(s) added)\n", filepath.ToSlash(filepath.Join(uiRel, "index.ts")), len(resolved))
	return nil
}

func runDiff(args []string) error {
	fsFlags := flag.NewFlagSet("diff", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	cfg := loadConfig(*dir)
	uiRel := aliasDir(cfg, "ui", "ui")

	checked := 0
	modified := 0
	checkFile := func(regPath, relPath string, isComp bool) error {
		localPath := filepath.Join(*dir, filepath.FromSlash(relPath))
		localData, err := os.ReadFile(localPath)
		if os.IsNotExist(err) {
			return nil
		}
		if err != nil {
			return err
		}
		regData, err := fs.ReadFile(registryFS, regPath)
		if err != nil {
			return err
		}
		if isComp {
			regData = transformComponentSource(cfg, regData)
		}
		checked++
		if bytes.Equal(localData, regData) {
			fmt.Printf("  ✓ %s (up to date)\n", relPath)
		} else {
			modified++
			fmt.Printf("  ~ %s (differs from %s)\n", relPath, version)
			printLineDiff(string(regData), string(localData))
		}
		return nil
	}

	for _, f := range coreFileSpecs(cfg) {
		if err := checkFile(f.regPath, f.relPath, false); err != nil {
			return err
		}
	}
	for _, c := range catalog {
		relPath := filepath.ToSlash(filepath.Join(uiRel, c.Name+".tsx"))
		if err := checkFile("registry/ui/"+c.Name+".tsx", relPath, true); err != nil {
			return err
		}
	}
	fmt.Printf("\nChecked %d installed file(s): %d modified, %d identical.\n", checked, modified, checked-modified)
	return nil
}

func runUpdate(args []string) error {
	fsFlags := flag.NewFlagSet("update", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	force := fsFlags.Bool("force", false, "overwrite locally modified files")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	cfg := loadConfig(*dir)
	lock := loadLockfile(*dir)
	uiRel := aliasDir(cfg, "ui", "ui")
	uiDir := filepath.Join(*dir, uiRel)

	var installed []string
	for _, c := range catalog {
		if _, err := os.Stat(filepath.Join(uiDir, c.Name+".tsx")); err == nil {
			installed = append(installed, c.Name)
		}
	}
	if len(installed) == 0 {
		fmt.Printf("No nsgo-shadcn components installed in %s (run 'nsgo-shadcn add ...').\n", *dir)
		return nil
	}

	updated := 0
	upToDate := 0
	skipped := 0

	updateOne := func(regPath, relPath string, isComp bool) error {
		dstPath := filepath.Join(*dir, filepath.FromSlash(relPath))
		localData, err := os.ReadFile(dstPath)
		if os.IsNotExist(err) {
			return nil
		}
		if err != nil {
			return err
		}
		regData, err := fs.ReadFile(registryFS, regPath)
		if err != nil {
			return err
		}
		if isComp {
			regData = transformComponentSource(cfg, regData)
		}
		if bytes.Equal(localData, regData) {
			lock.Files[relPath] = hashBytes(regData)
			upToDate++
			fmt.Printf("  = %s (up to date)\n", relPath)
			return nil
		}
		if !*force {
			baseline, hasBaseline := lock.Files[relPath]
			if !hasBaseline || hashBytes(localData) != baseline {
				skipped++
				fmt.Printf("  ! %s (locally modified, skipped; pass --force to overwrite)\n", relPath)
				return nil
			}
		}
		if err := os.WriteFile(dstPath, regData, 0o644); err != nil {
			return err
		}
		lock.Files[relPath] = hashBytes(regData)
		updated++
		fmt.Printf("  ↑ %s (updated to %s)\n", relPath, version)
		return nil
	}

	for _, f := range coreFileSpecs(cfg) {
		if err := updateOne(f.regPath, f.relPath, false); err != nil {
			return err
		}
	}
	for _, name := range installed {
		relPath := filepath.ToSlash(filepath.Join(uiRel, name+".tsx"))
		if err := updateOne("registry/ui/"+name+".tsx", relPath, true); err != nil {
			return err
		}
	}
	if err := writeBarrelIndex(uiDir); err != nil {
		return err
	}
	if err := saveLockfile(*dir, lock); err != nil {
		return err
	}
	fmt.Printf("  ✓ update complete (%s): %d updated, %d up to date, %d skipped\n", version, updated, upToDate, skipped)
	return nil
}

func titleCase(slug string) string {
	parts := strings.Split(slug, "-")
	for i, p := range parts {
		if len(p) > 0 {
			parts[i] = strings.ToUpper(p[:1]) + p[1:]
		}
	}
	return strings.Join(parts, " ")
}

func runRegistry(args []string) error {
	fsFlags := flag.NewFlagSet("registry", flag.ContinueOnError)
	out := fsFlags.String("out", "", "optional output file path (stdout if omitted)")
	inline := fsFlags.Bool("inline", false, "embed component source content in files[]")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}
	type regFile struct {
		Path    string `json:"path"`
		Type    string `json:"type"`
		Content string `json:"content,omitempty"`
	}
	type regItem struct {
		Name                 string    `json:"name"`
		Type                 string    `json:"type"`
		Title                string    `json:"title,omitempty"`
		Category             string    `json:"category,omitempty"`
		Description          string    `json:"description"`
		RegistryDependencies []string  `json:"registryDependencies,omitempty"`
		Files                []regFile `json:"files"`
	}
	type regManifest struct {
		Schema   string    `json:"$schema"`
		Name     string    `json:"name"`
		Homepage string    `json:"homepage"`
		Version  string    `json:"version,omitempty"`
		Items    []regItem `json:"items"`
	}
	manifest := regManifest{
		Schema:   "https://ui.shadcn.com/schema/registry.json",
		Name:     "nsgo-shadcn",
		Homepage: "https://github.com/Heyana/nsgo-shadcn",
		Version:  version,
		Items:    make([]regItem, 0, len(catalog)),
	}
	for _, c := range catalog {
		content := ""
		if *inline {
			if raw, err := fs.ReadFile(registryFS, "registry/ui/"+c.Name+".tsx"); err == nil {
				content = string(raw)
			}
		}
		manifest.Items = append(manifest.Items, regItem{
			Name:                 c.Name,
			Type:                 "registry:ui",
			Title:                titleCase(c.Name),
			Category:             c.Category,
			Description:          c.Description,
			RegistryDependencies: c.Deps,
			Files: []regFile{
				{Path: "ui/" + c.Name + ".tsx", Type: "registry:ui", Content: content},
			},
		})
	}
	data, err := json.MarshalIndent(manifest, "", "  ")
	if err != nil {
		return err
	}
	data = append(data, '\n')
	if *out != "" {
		if err := os.WriteFile(*out, data, 0o644); err != nil {
			return err
		}
		fmt.Printf("Wrote %s (%d items)\n", *out, len(manifest.Items))
		return nil
	}
	fmt.Print(string(data))
	return nil
}

type diffOp struct {
	kind    byte // ' ', '-', '+'
	line    string
	baseNo  int
	localNo int
}

func computeUnifiedDiff(baseText, localText string) []diffOp {
	a := strings.Split(baseText, "\n")
	b := strings.Split(localText, "\n")
	m, n := len(a), len(b)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := m - 1; i >= 0; i-- {
		for j := n - 1; j >= 0; j-- {
			if a[i] == b[j] {
				dp[i][j] = dp[i+1][j+1] + 1
			} else if dp[i+1][j] >= dp[i][j+1] {
				dp[i][j] = dp[i+1][j]
			} else {
				dp[i][j] = dp[i][j+1]
			}
		}
	}
	var ops []diffOp
	i, j := 0, 0
	for i < m || j < n {
		if i < m && j < n && a[i] == b[j] {
			ops = append(ops, diffOp{kind: ' ', line: a[i], baseNo: i + 1, localNo: j + 1})
			i++
			j++
		} else if i < m && (j == n || dp[i+1][j] >= dp[i][j+1]) {
			ops = append(ops, diffOp{kind: '-', line: a[i], baseNo: i + 1})
			i++
		} else {
			ops = append(ops, diffOp{kind: '+', line: b[j], localNo: j + 1})
			j++
		}
	}
	return ops
}

func printLineDiff(baseText, localText string) {
	ops := computeUnifiedDiff(baseText, localText)
	const ctx = 2
	const maxLines = 24
	keep := make([]bool, len(ops))
	for idx, op := range ops {
		if op.kind != ' ' {
			for k := max(0, idx-ctx); k <= min(len(ops)-1, idx+ctx); k++ {
				keep[k] = true
			}
		}
	}
	printed := 0
	inHunk := false
	for idx, op := range ops {
		if !keep[idx] {
			inHunk = false
			continue
		}
		if !inHunk {
			inHunk = true
			fmt.Printf("      @@ -%d +%d @@\n", max(1, op.baseNo), max(1, op.localNo))
		}
		if printed >= maxLines {
			fmt.Println("      ... (diff truncated)")
			break
		}
		fmt.Printf("      %c %s\n", op.kind, op.line)
		printed++
	}
}

func resolveComponents(names []string) ([]string, error) {
	byName := make(map[string]componentSpec, len(catalog))
	for _, c := range catalog {
		byName[c.Name] = c
	}
	seen := make(map[string]bool)
	var out []string
	var visit func(string) error
	visit = func(raw string) error {
		name := strings.ToLower(strings.TrimSpace(raw))
		if name == "" {
			return nil
		}
		spec, ok := byName[name]
		if !ok {
			return fmt.Errorf("unknown component %q (run 'nsgo-shadcn list')", raw)
		}
		if seen[name] {
			return nil
		}
		seen[name] = true
		for _, dep := range spec.Deps {
			if err := visit(dep); err != nil {
				return err
			}
		}
		out = append(out, name)
		return nil
	}
	for _, n := range names {
		if err := visit(n); err != nil {
			return nil, err
		}
	}
	return out, nil
}

func relativeImportPrefix(fromDir, toDir string) string {
	rel, err := filepath.Rel(fromDir, toDir)
	if err != nil {
		return "../" + filepath.ToSlash(toDir)
	}
	rel = filepath.ToSlash(rel)
	if !strings.HasPrefix(rel, ".") {
		rel = "./" + rel
	}
	return rel
}

func transformComponentSource(cfg ComponentsConfig, raw []byte) []byte {
	uiRel := aliasDir(cfg, "ui", "ui")
	libRel := aliasDir(cfg, "lib", "lib")
	themeRel := aliasDir(cfg, "theme", "theme")
	libPrefix := relativeImportPrefix(uiRel, libRel)
	themePrefix := relativeImportPrefix(uiRel, themeRel)
	if libPrefix == "../lib" && themePrefix == "../theme" {
		return raw
	}
	s := string(raw)
	s = strings.ReplaceAll(s, `"../lib/`, `"`+libPrefix+`/`)
	s = strings.ReplaceAll(s, `'../lib/`, `'`+libPrefix+`/`)
	s = strings.ReplaceAll(s, `"../theme/`, `"`+themePrefix+`/`)
	s = strings.ReplaceAll(s, `'../theme/`, `'`+themePrefix+`/`)
	return []byte(s)
}

func copyCoreFiles(dir string, cfg ComponentsConfig, lock *Lockfile, overwrite bool) error {
	for _, f := range coreFileSpecs(cfg) {
		dst := filepath.Join(dir, filepath.FromSlash(f.relPath))
		wrote, data, err := copyEmbeddedFile(f.regPath, dst, overwrite)
		if err != nil {
			return err
		}
		if wrote && lock != nil {
			lock.Files[f.relPath] = hashBytes(data)
		}
	}
	return nil
}

func copyEmbeddedComponent(cfg ComponentsConfig, srcPath, dstPath string, overwrite bool) (bool, []byte, error) {
	if !overwrite {
		if _, err := os.Stat(dstPath); err == nil {
			return false, nil, nil
		}
	}
	raw, err := fs.ReadFile(registryFS, srcPath)
	if err != nil {
		return false, nil, err
	}
	data := transformComponentSource(cfg, raw)
	if err := os.MkdirAll(filepath.Dir(dstPath), 0o755); err != nil {
		return false, nil, err
	}
	if err := os.WriteFile(dstPath, data, 0o644); err != nil {
		return false, nil, err
	}
	return true, data, nil
}

func copyEmbeddedFile(srcPath, dstPath string, overwrite bool) (bool, []byte, error) {
	if !overwrite {
		if _, err := os.Stat(dstPath); err == nil {
			return false, nil, nil
		}
	}
	data, err := fs.ReadFile(registryFS, srcPath)
	if err != nil {
		return false, nil, err
	}
	if err := os.MkdirAll(filepath.Dir(dstPath), 0o755); err != nil {
		return false, nil, err
	}
	if err := os.WriteFile(dstPath, data, 0o644); err != nil {
		return false, nil, err
	}
	return true, data, nil
}

func writeBarrelIndex(uiDir string) error {
	entries, err := os.ReadDir(uiDir)
	if err != nil {
		return err
	}
	var names []string
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(e.Name(), ".tsx") {
			continue
		}
		names = append(names, strings.TrimSuffix(e.Name(), ".tsx"))
	}
	slices.Sort(names)
	var b strings.Builder
	for _, name := range names {
		fmt.Fprintf(&b, "export * from \"./%s\";\n", name)
	}
	return os.WriteFile(filepath.Join(uiDir, "index.ts"), []byte(b.String()), 0o644)
}
