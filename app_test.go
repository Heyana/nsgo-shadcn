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

	// Next navigation button advances to Toggle + Toggle interaction
	app.Press("id:nav-next-btn")
	has(t, app, "Toggle", "nsgo-shadcn add toggle")
	app.Press("id:demo-toggle")
	has(t, app, "B  Normal")

	// Switch
	app.Press("id:nav-switch")
	app.Press("id:demo-switch")
	has(t, app, "Airplane Mode (Off)")

	// Slider
	app.Press("id:nav-slider")
	app.Press("id:demo-slider-inc")
	has(t, app, "65%")

	// Select
	app.Press("id:nav-select")
	app.Press("id:demo-select")
	has(t, app, "Pure Go reactive UI")
	app.Press("id:demo-select-opt-nsgo-go")
	has(t, app, "NSGo Go")

	// Combobox
	app.Press("id:nav-combobox")
	app.Press("id:demo-combobox")
	has(t, app, "iPhone & iPad")
	app.Press("id:demo-combobox-opt-ios")
	has(t, app, "iOS (UIKit)")

	// Data Table
	app.Press("id:nav-data-table")
	has(t, app, "Data Table", "nsgo-shadcn add data-table")
	app.Press("id:demo-datatable-sel-r1")
	has(t, app, "1 selected · 5 row(s)")

	// Form live validation
	app.Press("id:nav-form")
	has(t, app, "Form", "Create account")
	app.Press("id:form-submit-btn")
	has(t, app, "Name is required.", "Email is required.")
	app.Type("id:form-name", "Alan")
	app.Type("id:form-email", "alan@nsgo.dev")
	app.Press("id:form-submit-btn")
	has(t, app, "Form valid")

	// Calendar & Date Picker
	app.Press("id:nav-calendar")
	app.Press("id:demo-calendar-day-15")
	has(t, app, "Selected: 2026-12-15")
	app.Press("id:nav-date-picker")
	app.Press("2026-12-15")
	has(t, app, "December 2026")
	app.Press("16")

	// Carousel & Chart & Progress
	app.Press("id:nav-carousel")
	app.Press("id:demo-carousel-next")
	has(t, app, "Second slide")
	app.Press("id:nav-chart")
	app.Press("id:demo-chart-bar-3")
	has(t, app, "Apr: 91 builds")
	app.Press("id:nav-progress")
	app.Press("+15%")
	has(t, app, "79%")

	// Dialog + backdrop dismiss
	app.Press("id:nav-dialog")
	app.Press("id:demo-dialog-open")
	has(t, app, "Edit profile")
	app.Press("id:demo-dialog-backdrop")

	// AlertDialog, Sheet, Drawer, Popover
	app.Press("id:nav-alert-dialog")
	app.Press("Show Dialog")
	has(t, app, "Are you absolutely sure?")
	app.Press("Cancel")

	app.Press("id:nav-sheet")
	app.Press("Open Sheet")
	has(t, app, "Make changes to your profile here.")
	app.Press("Close")

	app.Press("id:nav-drawer")
	app.Press("id:demo-drawer-open")
	has(t, app, "Move Goal")
	app.Press("id:demo-drawer-backdrop")

	app.Press("id:nav-popover")
	app.Press("Open Popover")
	has(t, app, "Dimensions")
	app.Press("Done")

	// DropdownMenu (Button inside trigger!) & ContextMenu & Menubar
	app.Press("id:nav-dropdown-menu")
	app.Press("Open Menu")
	has(t, app, "My Account")
	app.Press("id:demo-dropdown-backdrop")

	app.Press("id:nav-context-menu")
	app.Press("Click or Long-Press here")
	has(t, app, "Reload")
	app.Press("Reload")

	app.Press("id:nav-menubar")
	app.Press("File")
	has(t, app, "New Tab")
	app.Press("New Tab")

	// Tabs, Pagination, Accordion, Collapsible (Button inside trigger!), Resizable
	app.Press("id:nav-tabs")
	app.Press("Password")
	has(t, app, "Change your password here.")

	app.Press("id:nav-pagination")
	app.Press("id:demo-pagination-next")
	has(t, app, "Page 3 of 5")

	app.Press("id:nav-accordion")
	app.Press("Is it styled?")
	has(t, app, "Yes. It comes with clean shadcn/ui Tailwind defaults.")

	app.Press("id:nav-collapsible")
	app.Press("⇅")
	has(t, app, "nsgo-dev/nsgo-tsx")

	app.Press("id:nav-resizable")
	app.Press("id:demo-resizable-handle")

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
