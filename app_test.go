package main

import (
	"slices"
	"testing"

	"github.com/nsgo-dev/nsgo/nsgotest"
)

func TestMain(m *testing.M) { nsgotest.Main(m) }

func has(t *testing.T, app *nsgotest.App, texts ...string) {
	t.Helper()
	got := app.Texts()
	for _, want := range texts {
		if !slices.Contains(got, want) {
			t.Errorf("missing %q in %q", want, got)
		}
	}
}

func TestShowcaseInteractions(t *testing.T) {
	app := nsgotest.Start(t, Root, nsgotest.Size(1120, 780))
	has(t, app, "nsgo-shadcn", "Buttons & Variants", "Primary (0)")

	app.Press("id:primary-btn")
	app.Press("id:primary-btn")
	has(t, app, "Primary (2)")

	app.Press("id:progress-inc-btn")
	has(t, app, "83%")

	// Switch to Forms tab
	app.Press("id:tab-forms")
	has(t, app, "Project Settings", "Push Notifications")
	app.Press("id:notif-switch")
	app.Press("id:terms-checkbox")
	app.Press("id:acc-2")
	has(t, app, "Run nsgo-shadcn add button card dialog to copy source files into your repo and edit freely.")
	app.Press("id:save-settings-btn")
	has(t, app, "Settings saved")

	// Switch to Overlays tab
	app.Press("id:tab-overlays")
	has(t, app, "Recent Invoices", "INV-001")
	app.Press("id:open-dialog-btn")
	has(t, app, "Edit Profile")
	app.Press("id:dialog-save-btn")
	has(t, app, "Profile updated")

	// Open Sheet and close it
	app.Press("id:open-sheet-btn")
	has(t, app, "Component Inspector")
	app.Press("text:Close")

	// Open AlertDialog and confirm reset
	app.Press("id:open-alert-btn")
	has(t, app, "Are you absolutely sure?")
	app.Press("text:Reset State")
	has(t, app, "Demo state reset")

	// Open Command Palette and verify backdrop press dismisses it
	app.Press("id:open-command-btn")
	has(t, app, "Toggle Light / Dark Mode")
	app.Press("id:demo-command-backdrop")
	if app.Exists("id:cmd-item-trigger-toast") {
		t.Errorf("command palette stayed open after pressing backdrop")
	}

	// Re-open Command Palette and execute an item
	app.Press("id:open-command-btn")
	app.Press("id:cmd-item-trigger-toast")
	has(t, app, "Command executed")

	// Switch theme preset and dark mode
	app.Press("id:theme-blue")
	app.Press("id:theme-mode-btn")
	has(t, app, "Light Mode")
}
