package main

import (
	"bytes"
	"os"
	"path/filepath"
	"testing"
)

func TestInitAddDiffAndUpdate(t *testing.T) {
	tmp := t.TempDir()

	if err := run([]string{"init", "--dir", tmp}); err != nil {
		t.Fatalf("init failed: %v", err)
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

	// Modify a component locally, run diff, then restore with update
	target := filepath.Join(tmp, "ui/label.tsx")
	orig, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(target, append(orig, []byte("\n// custom\n")...), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := run([]string{"diff", "--dir", tmp}); err != nil {
		t.Fatalf("diff failed: %v", err)
	}
	if err := run([]string{"update", "--dir", tmp}); err != nil {
		t.Fatalf("update failed: %v", err)
	}
	restored, err := os.ReadFile(target)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(orig, restored) {
		t.Fatalf("update did not restore ui/label.tsx")
	}
}

func TestAddAll50AndRegistrySync(t *testing.T) {
	if len(catalog) != 50 {
		t.Fatalf("expected 50 components in v1.0.0 catalog, got %d", len(catalog))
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
}
