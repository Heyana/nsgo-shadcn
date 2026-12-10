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
	has(t, app, "nsgo/ui", "v1.2.0", "64 components", "Button", "nsgo-shadcn add button")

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

	// Native Slider & Native InputOTP
	app.Press("id:nav-slider")
	has(t, app, "Volume", "60%")
	app.Press("id:nav-input-otp")
	has(t, app, "nsgo-shadcn add input-otp")

	// Anchored Select Popover (no modal backdrop)
	app.Press("id:nav-select")
	app.Press("id:demo-select")
	has(t, app, "Pure Go reactive UI")
	app.Press("id:demo-select-opt-nsgo-go")
	has(t, app, "NSGo Go")

	// Anchored Combobox Popover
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

	// Calendar & Anchored Date Picker Popover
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

	// Dialog + backdrop dismiss + Global Imperative Modal
	app.Press("id:nav-dialog")
	app.Press("id:demo-dialog-open")
	has(t, app, "Edit profile")
	app.Press("id:demo-dialog-backdrop")
	app.Press("id:demo-global-modal-open")
	has(t, app, "Global Imperative Modal")
	app.Press("id:demo-global-modal-confirm")
	has(t, app, "Global modal confirmed")

	// AlertDialog, Sheet, Drawer, Anchored Popover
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

	// Anchored DropdownMenu & Menubar
	app.Press("id:nav-dropdown-menu")
	app.Press("Open Menu")
	has(t, app, "My Account")
	app.Press("Profile")

	app.Press("id:nav-menubar")
	app.Press("File")
	has(t, app, "New Tab")
	app.Press("New Tab")

	// Tabs, Pagination, Accordion, Collapsible, Native Resizable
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
	app.Press("id:demo-collapsible-trigger")
	has(t, app, "nsgo-dev/nsgo-tsx")

	app.Press("id:nav-resizable")
	has(t, app, "Panel One", "Panel Two")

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

func TestShadcnV4ParityComponents(t *testing.T) {
	app := nsgotest.Start(t, Root, nsgotest.Size(1200, 800))

	// Button Group (and verify category-ordered Prev/Next navigation)
	app.Press("id:nav-button-group")
	has(t, app, "Button Group", "3 selected", "Toggle Group", "Input")
	app.Press("id:demo-btngroup-archive")
	has(t, app, "2 selected")

	// Spinner & Sonner
	app.Press("id:nav-spinner")
	has(t, app, "Spinner", "Building bundle…")
	app.Press("id:nav-sonner")
	app.Press("id:demo-sonner-btn")
	has(t, app, "Event has been created")

	// Field, Input Group & Native Select
	app.Press("id:nav-field")
	has(t, app, "Field", "Workspace Name")
	app.Press("id:nav-input-group")
	has(t, app, "Input Group", "https://")
	app.Press("id:demo-input-group-copy")
	has(t, app, "Copied URL")
	app.Press("id:nav-native-select")
	app.Press("id:demo-native-select")
	app.Press("id:demo-native-select-opt-banana")
	has(t, app, "Banana")

	// Item, Navigation Menu & Direction
	app.Press("id:nav-item")
	has(t, app, "Item", "NSGo Shadcn v1.1")
	app.Press("id:nav-navigation-menu")
	has(t, app, "Introduction", "Installation")
	app.Press("id:demo-nav-components")
	has(t, app, "Overlays")
	app.Press("id:nav-direction")
	has(t, app, "LTR aligned content", "RTL aligned content")

	// Chat Suite: Attachment, Bubble, Marker, Message, Message Scroller
	app.Press("id:nav-attachment")
	has(t, app, "architecture-spec.pdf")
	app.Press("id:demo-attachment-remove")
	has(t, app, "Restore Attachment")
	app.Press("id:demo-attachment-restore")
	has(t, app, "architecture-spec.pdf")

	app.Press("id:nav-bubble")
	has(t, app, "Does nsgo-shadcn support 100% shadcn v4 exports?")
	app.Press("id:nav-marker")
	has(t, app, "Today", "New messages below")
	app.Press("id:nav-message")
	has(t, app, "Gemini", "Verified")
	app.Press("id:nav-message-scroller")
	has(t, app, "Loaded 64 native shadcn components.", "Jump to latest")
}
