// Command nsgo-shadcn is a zero-dependency copy-into-app CLI for NSGo TSX shadcn/ui components.
package main

import (
	"bytes"
	"embed"
	"flag"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
)

const version = "v1.1.0"

//go:embed registry/lib/*.ts registry/lib/*.tsx registry/theme/*.ts registry/ui/*.tsx registry/ui/*.ts
var registryFS embed.FS

type componentSpec struct {
	Name        string
	Category    string
	Description string
	Deps        []string
}

var catalog = []componentSpec{
	{Name: "button", Category: "Actions", Description: "Interactive button with 6 shadcn variants and 4 sizes"},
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
	{Name: "select", Category: "Forms", Description: "Trigger and modal option picker with descriptions"},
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
	{Name: "popover", Category: "Overlays", Description: "Lightweight popover card overlay"},
	{Name: "tooltip", Category: "Overlays", Description: "Native floating hover tooltip wrapping nsgo/base Tooltip"},
	{Name: "hover-card", Category: "Overlays", Description: "Floating rich preview card on hover via nsgo/base Tooltip"},
	{Name: "command", Category: "Overlays", Description: "Searchable ⌘K command palette dialog", Deps: []string{"kbd"}},
	{Name: "dropdown-menu", Category: "Overlays", Description: "Action menu with shortcuts, checkables and separators", Deps: []string{"kbd"}},
	{Name: "context-menu", Category: "Overlays", Description: "Long-press / trigger context menu with shortcuts", Deps: []string{"kbd", "dropdown-menu"}},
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
  nsgo-shadcn update [--dir .]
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

	fmt.Printf("Initialized nsgo-shadcn %s in %s\n", version, *dir)
	fmt.Println("  + lib/utils.ts")
	fmt.Println("  + lib/icons.tsx")
	fmt.Println("  + lib/motion.tsx")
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

func runDiff(args []string) error {
	fsFlags := flag.NewFlagSet("diff", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	checked := 0
	modified := 0
	checkFile := func(regPath, relPath string) error {
		localPath := filepath.Join(*dir, relPath)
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
		checked++
		if bytes.Equal(localData, regData) {
			fmt.Printf("  ✓ %s (up to date)\n", relPath)
		} else {
			modified++
			fmt.Printf("  ~ %s (modified locally vs %s)\n", relPath, version)
		}
		return nil
	}

	if err := checkFile("registry/lib/utils.ts", "lib/utils.ts"); err != nil {
		return err
	}
	if err := checkFile("registry/lib/icons.tsx", "lib/icons.tsx"); err != nil {
		return err
	}
	if err := checkFile("registry/lib/motion.tsx", "lib/motion.tsx"); err != nil {
		return err
	}
	if err := checkFile("registry/theme/tokens.ts", "theme/tokens.ts"); err != nil {
		return err
	}
	for _, c := range catalog {
		if err := checkFile("registry/ui/"+c.Name+".tsx", "ui/"+c.Name+".tsx"); err != nil {
			return err
		}
	}
	fmt.Printf("\nChecked %d installed file(s): %d modified, %d identical.\n", checked, modified, checked-modified)
	return nil
}

func runUpdate(args []string) error {
	fsFlags := flag.NewFlagSet("update", flag.ContinueOnError)
	dir := fsFlags.String("dir", ".", "target NSGo TSX project directory")
	if err := fsFlags.Parse(args); err != nil {
		return err
	}

	var installed []string
	for _, c := range catalog {
		if _, err := os.Stat(filepath.Join(*dir, "ui", c.Name+".tsx")); err == nil {
			installed = append(installed, c.Name)
		}
	}
	if len(installed) == 0 {
		fmt.Printf("No nsgo-shadcn components installed in %s (run 'nsgo-shadcn add ...').\n", *dir)
		return nil
	}
	if err := copyCoreFiles(*dir, true); err != nil {
		return err
	}
	uiDir := filepath.Join(*dir, "ui")
	for _, name := range installed {
		if _, err := copyEmbeddedFile("registry/ui/"+name+".tsx", filepath.Join(uiDir, name+".tsx"), true); err != nil {
			return err
		}
		fmt.Printf("  ↑ ui/%s.tsx (updated to %s)\n", name, version)
	}
	if err := writeBarrelIndex(uiDir); err != nil {
		return err
	}
	fmt.Printf("  ✓ updated %d component(s) to %s\n", len(installed), version)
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
		{"registry/lib/icons.tsx", filepath.Join(dir, "lib", "icons.tsx")},
		{"registry/lib/motion.tsx", filepath.Join(dir, "lib", "motion.tsx")},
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
