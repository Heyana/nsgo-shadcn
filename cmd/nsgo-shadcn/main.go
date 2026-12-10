// Command nsgo-shadcn is a zero-dependency copy-into-app CLI for NSGo TSX shadcn/ui components.
package main

import (
	"embed"
	"flag"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
)

const version = "v0.2.0"

//go:embed registry/lib/*.ts registry/theme/*.ts registry/ui/*.tsx registry/ui/*.ts
var registryFS embed.FS

type componentSpec struct {
	Name        string
	Category    string
	Description string
	Deps        []string
}

var catalog = []componentSpec{
	{Name: "button", Category: "Actions", Description: "Interactive button with 6 shadcn variants and 4 sizes"},
	{Name: "badge", Category: "Display", Description: "Compact status badge with semantic variants"},
	{Name: "card", Category: "Display", Description: "Composable Card, Header, Title, Description, Content, Footer"},
	{Name: "avatar", Category: "Display", Description: "Circular avatar with image and fallback initials"},
	{Name: "kbd", Category: "Display", Description: "Keyboard shortcut keycap indicator"},
	{Name: "separator", Category: "Layout", Description: "Horizontal or vertical hairline divider"},
	{Name: "skeleton", Category: "Feedback", Description: "Loading placeholder block"},
	{Name: "progress", Category: "Feedback", Description: "Reactive progress bar with smooth width transitions"},
	{Name: "alert", Category: "Feedback", Description: "Inline callout banner with semantic variants"},
	{Name: "toast", Category: "Feedback", Description: "Imperative toast() queue and Toaster overlay"},
	{Name: "input", Category: "Forms", Description: "Styled text input wrapping nsgo/base Input"},
	{Name: "textarea", Category: "Forms", Description: "Multiline text input wrapping nsgo/base Input"},
	{Name: "label", Category: "Forms", Description: "Accessible form label with required indicator"},
	{Name: "switch", Category: "Forms", Description: "Tactile toggle switch with spring thumb transition"},
	{Name: "checkbox", Category: "Forms", Description: "Accessible checkbox with checkmark indicator"},
	{Name: "radio-group", Category: "Forms", Description: "Context-backed single-choice radio group"},
	{Name: "select", Category: "Forms", Description: "Trigger and modal option picker with descriptions"},
	{Name: "tabs", Category: "Navigation", Description: "Context-backed reactive tabs with spring layout"},
	{Name: "accordion", Category: "Layout", Description: "Collapsible single/multi accordion with spring animation"},
	{Name: "table", Category: "Data", Description: "Composable Table, Header, Body, Footer, Row, Head, Cell"},
	{Name: "dialog", Category: "Overlays", Description: "Modal dialog wrapping nsgo/base Dialog"},
	{Name: "alert-dialog", Category: "Overlays", Description: "Confirmation modal + native AlertDialog helper", Deps: []string{"dialog", "button"}},
	{Name: "sheet", Category: "Overlays", Description: "Slide-in side/bottom drawer wrapping nsgo/base Dialog"},
	{Name: "popover", Category: "Overlays", Description: "Lightweight popover card overlay"},
	{Name: "tooltip", Category: "Overlays", Description: "Compact press/hover hint tooltip"},
	{Name: "command", Category: "Overlays", Description: "Searchable ⌘K command palette dialog", Deps: []string{"kbd"}},
	{Name: "dropdown-menu", Category: "Overlays", Description: "Action menu with shortcuts, checkables and separators", Deps: []string{"kbd"}},
	{Name: "combobox", Category: "Forms", Description: "Searchable select picker with live filtering"},
	{Name: "slider", Category: "Forms", Description: "Interactive range slider with tactile stops and controls"},
	{Name: "toggle", Category: "Actions", Description: "Two-state pressable toggle button"},
	{Name: "toggle-group", Category: "Actions", Description: "Single or multi-select toggle button group"},
	{Name: "input-otp", Category: "Forms", Description: "Segmented one-time passcode input"},
	{Name: "breadcrumb", Category: "Navigation", Description: "Hierarchical breadcrumb trail with separators"},
	{Name: "pagination", Category: "Navigation", Description: "Page navigation bar with prev/next controls"},
	{Name: "hover-card", Category: "Overlays", Description: "Floating rich preview card on hover via nsgo/base Tooltip"},
	{Name: "collapsible", Category: "Layout", Description: "Expandable section with spring layout animation"},
	{Name: "scroll-area", Category: "Layout", Description: "Styled scrollable container wrapping nsgo Scroll"},
	{Name: "calendar", Category: "Date", Description: "Zero-dependency interactive month calendar grid"},
	{Name: "date-picker", Category: "Date", Description: "Date input trigger with floating Calendar dialog", Deps: []string{"calendar"}},
	{Name: "empty", Category: "Feedback", Description: "Structured empty state placeholder with action slot"},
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
	case "list", "ls":
		return runList()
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
	fmt.Printf(`nsgo-shadcn %s — Copy-into-app shadcn/ui components for NSGo TSX

Usage:
  nsgo-shadcn init [--dir .] [--overwrite]
  nsgo-shadcn add <component...> [--all] [--dir .] [--overwrite]
  nsgo-shadcn list
  nsgo-shadcn version
`, version)
}

func runList() error {
	fmt.Printf("Available NSGo TSX components (%d):\n\n", len(catalog))
	for _, c := range catalog {
		depNote := ""
		if len(c.Deps) > 0 {
			depNote = fmt.Sprintf(" [deps: %s]", strings.Join(c.Deps, ", "))
		}
		fmt.Printf("  %-14s %-11s %s%s\n", c.Name, "["+c.Category+"]", c.Description, depNote)
	}
	return nil
}

func runInit(args []string) error {
	fsFlags := flag.NewFlagSet("init", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	overwrite := fsFlags.Bool("overwrite", false, "overwrite existing files")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	if err := copyCoreFiles(*dir, *overwrite); err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Join(*dir, "ui"), 0o755); err != nil {
		return err
	}

	fmt.Printf("Initialized nsgo-shadcn in %s\n", *dir)
	fmt.Println("  + lib/utils.ts")
	fmt.Println("  + theme/tokens.ts")
	fmt.Println("  + ui/")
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

	// Ensure core helpers exist (never clobber unless --overwrite)
	if err := copyCoreFiles(*dir, *overwrite); err != nil {
		return err
	}

	uiDir := filepath.Join(*dir, "ui")
	if err := os.MkdirAll(uiDir, 0o755); err != nil {
		return err
	}

	for _, name := range resolved {
		srcPath := fmt.Sprintf("registry/ui/%s.tsx", name)
		dstPath := filepath.Join(uiDir, name+".tsx")
		wrote, err := copyEmbeddedFile(srcPath, dstPath, *overwrite)
		if err != nil {
			return err
		}
		if wrote {
			fmt.Printf("  + ui/%s.tsx\n", name)
		} else {
			fmt.Printf("  = ui/%s.tsx (exists, skipped; use --overwrite to replace)\n", name)
		}
	}

	if err := writeBarrelIndex(uiDir); err != nil {
		return err
	}
	fmt.Printf("  ✓ updated ui/index.ts (%d component(s) added)\n", len(resolved))
	return nil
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

func copyCoreFiles(dir string, overwrite bool) error {
	files := []struct {
		src string
		dst string
	}{
		{"registry/lib/utils.ts", filepath.Join(dir, "lib", "utils.ts")},
		{"registry/theme/tokens.ts", filepath.Join(dir, "theme", "tokens.ts")},
	}
	for _, f := range files {
		if _, err := copyEmbeddedFile(f.src, f.dst, overwrite); err != nil {
			return err
		}
	}
	return nil
}

func copyEmbeddedFile(srcPath, dstPath string, overwrite bool) (bool, error) {
	if !overwrite {
		if _, err := os.Stat(dstPath); err == nil {
			return false, nil
		}
	}
	data, err := fs.ReadFile(registryFS, srcPath)
	if err != nil {
		return false, err
	}
	if err := os.MkdirAll(filepath.Dir(dstPath), 0o755); err != nil {
		return false, err
	}
	if err := os.WriteFile(dstPath, data, 0o644); err != nil {
		return false, err
	}
	return true, nil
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
