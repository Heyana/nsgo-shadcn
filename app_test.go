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

func TestShadcnGalleryShowcase(t *testing.T) {
	app := nsgotest.Start(t, Root, nsgotest.Size(1200, 800))

	// Default landing page is Button
	has(t, app, "nsgo/ui", "v1.0.0", "50 components", "Button", "nsgo-shadcn add button")

	// Interactive primary button on Preview canvas
	app.Press("id:demo-button-primary")
	has(t, app, "Primary (1)")

	// Switch to Code tab and back to Preview
	app.Press("id:stage-tab-code")
	has(t, app, "ui/button.tsx")
	app.Press("id:stage-tab-preview")

	// Next navigation button advances to Toggle
	app.Press("id:nav-next-btn")
	has(t, app, "Toggle", "nsgo-shadcn add toggle")

	// Sidebar navigation to Data Table
	app.Press("id:nav-data-table")
	has(t, app, "Data Table", "nsgo-shadcn add data-table")
	app.Press("id:demo-datatable-sel-r1")
	has(t, app, "1 selected · 5 row(s)")

	// Sidebar navigation to Form + live validation
	app.Press("id:nav-form")
	has(t, app, "Form", "Create account")
	app.Press("id:form-submit-btn")
	has(t, app, "Name is required.", "Email is required.")
	app.Type("id:form-name", "Alan")
	app.Type("id:form-email", "alan@nsgo.dev")
	app.Press("id:form-submit-btn")
	has(t, app, "Form valid")

	// Sidebar navigation to Calendar
	app.Press("id:nav-calendar")
	app.Press("id:demo-calendar-day-15")
	has(t, app, "Selected: 2026-12-15")

	// Sidebar navigation to Dialog + backdrop dismiss
	app.Press("id:nav-dialog")
	app.Press("id:demo-dialog-open")
	has(t, app, "Edit profile")
	app.Press("id:demo-dialog-backdrop")

	// Global Command Palette live search + backdrop dismiss
	app.Press("id:open-command-btn")
	app.Type("id:demo-command-input", "Dark")
	has(t, app, "Toggle Light / Dark Mode")
	app.Press("id:demo-command-backdrop")
	if app.Exists("id:cmd-item-toggle-theme") {
		t.Errorf("command palette stayed open after pressing backdrop")
	}

	// Theme accent & Dark Mode toggle
	app.Press("id:theme-blue")
	app.Press("id:theme-mode-btn")
	has(t, app, "Light")
}
