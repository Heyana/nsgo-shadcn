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
	has(t, app, "nsgo-shadcn", "40 Components", "Buttons & Variants", "Primary (0)")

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

	// Open DropdownMenu and dismiss via backdrop
	app.Press("id:demo-dropdown-trigger")
	has(t, app, "Workspace Actions")
	app.Press("id:demo-dropdown-backdrop")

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

	// Switch to v0.2.0 tab and test new components
	app.Press("id:tab-v2")
	has(t, app, "Page 2 / 5", "55%", "2026-12-10")
	app.Press("id:demo-pagination-next")
	has(t, app, "Page 3 / 5")
	app.Press("id:demo-slider-inc")
	has(t, app, "60%")
	app.Press("id:demo-toggle")
	has(t, app, "Bold: OFF")
	app.Press("id:align-center")
	app.Press("id:demo-combobox")
	app.Press("id:demo-combobox-opt-ios")
	has(t, app, "iOS (UIKit)")
	app.Press("id:demo-calendar-day-15")
	has(t, app, "2026-12-15")
	app.Press("id:collapsible-btn")
	has(t, app, "• v0.2.0 — Added 14 new components (40 total)")

	// Switch theme preset and dark mode
	app.Press("id:theme-blue")
	app.Press("id:theme-mode-btn")
	has(t, app, "Light Mode")
}
