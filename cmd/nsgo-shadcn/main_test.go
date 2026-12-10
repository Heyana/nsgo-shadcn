package main

import (
	"bytes"
	"os"
	"path/filepath"
	"testing"
)

func TestInitAndAddComponents(t *testing.T) {
	tmp := t.TempDir()

	if err := run([]string{"init", "--dir", tmp}); err != nil {
		t.Fatalf("init failed: %v", err)
	}
	for _, rel := range []string{"lib/utils.ts", "theme/tokens.ts"} {
		if _, err := os.Stat(filepath.Join(tmp, rel)); err != nil {
			t.Fatalf("expected %s after init: %v", rel, err)
		}
	}

	// alert-dialog should automatically pull dialog + button
	if err := run([]string{"add", "--dir", tmp, "alert-dialog", "command"}); err != nil {
		t.Fatalf("add failed: %v", err)
	}
	for _, rel := range []string{
		"ui/button.tsx",
		"ui/dialog.tsx",
		"ui/alert-dialog.tsx",
		"ui/kbd.tsx",
		"ui/command.tsx",
		"ui/index.ts",
	} {
		if _, err := os.Stat(filepath.Join(tmp, rel)); err != nil {
			t.Fatalf("expected %s after add: %v", rel, err)
		}
	}
}

func TestAddAllAndRegistrySync(t *testing.T) {
	tmp := t.TempDir()
	if err := run([]string{"add", "--dir", tmp, "--all"}); err != nil {
		t.Fatalf("add --all failed: %v", err)
	}
	for _, c := range catalog {
		if _, err := os.Stat(filepath.Join(tmp, "ui", c.Name+".tsx")); err != nil {
			t.Fatalf("missing component %s: %v", c.Name, err)
		}
	}

	// Verify embedded registry matches repository root source files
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
			t.Errorf("registry/ui/%s.tsx is out of sync with ui/%s.tsx (run scripts/sync-registry.sh)", c.Name, c.Name)
		}
	}
}
