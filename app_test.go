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

func TestV1WorkspaceAndAllComponents(t *testing.T) {
	app := nsgotest.Start(t, Root, nsgotest.Size(1200, 820))
	has(t, app, "v1.0.0", "50 Components", "DataTable (Search · Sort · Select · Paginate)")

	// v1.0.0 DataTable sort & row select
	app.Press("id:demo-datatable-sel-r1")
	has(t, app, "1 selected · 6 row(s)")
	app.Press("id:demo-datatable-sort-target")

	// v1.0.0 Form validation error -> fill -> submit
	app.Press("id:form-submit-btn")
	has(t, app, "Name is required.", "Email is required.")
	app.Type("id:form-name", "Alan")
	app.Type("id:form-email", "alan@nsgo.dev")
	app.Press("id:form-submit-btn")
	has(t, app, "Invitation sent")

	// v1.0.0 BarChart, Carousel, ResizableSplit, Drawer (backdrop dismiss)
	app.Press("id:demo-chart-bar-5")
	has(t, app, "Sat: 94 builds")
	app.Press("id:demo-carousel-next")
	has(t, app, "Open Code CLI (init / add / diff / update)")
	app.Press("id:demo-resizable-handle")
	app.Press("id:open-drawer-btn")
	has(t, app, "Mobile-First Drawer")
	app.Press("id:demo-drawer-backdrop")

	// Sidebar collapse & tab navigation
	app.Press("id:demo-sidebar-toggle")
	app.Press("id:demo-sidebar-toggle")
	app.Press("id:demo-sidebar-item-components")
	has(t, app, "Buttons & Variants", "Primary (0)")
	app.Press("id:primary-btn")
	has(t, app, "Primary (1)")

	// Forms tab
	app.Press("id:tab-forms")
	has(t, app, "Project Settings")
	app.Press("id:save-settings-btn")
	has(t, app, "Settings saved")

	// Overlays tab + Command backdrop dismiss
	app.Press("id:tab-overlays")
	has(t, app, "Recent Invoices", "INV-001")
	app.Press("id:open-command-btn")
	has(t, app, "Toggle Light / Dark Mode")
	app.Press("id:demo-command-backdrop")
	if app.Exists("id:cmd-item-trigger-toast") {
		t.Errorf("command palette stayed open after pressing backdrop")
	}

	// Inputs & Date tab
	app.Press("id:tab-v2")
	app.Press("id:demo-pagination-next")
	has(t, app, "Page 3 / 5")
	app.Press("id:demo-calendar-day-15")
	has(t, app, "2026-12-15")

	// Theme & Dark Mode
	app.Press("id:theme-blue")
	app.Press("id:theme-mode-btn")
	has(t, app, "Light Mode")
}
