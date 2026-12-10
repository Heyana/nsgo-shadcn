# nsgo-shadcn Roadmap

Composable, zero-dependency shadcn/ui components built natively for **NSGo TSX** (`nsgo` + `nsgo/base` + Tailwind CSS 4, zero Node.js runtime).

## v0.1.0 — Foundation & Core 26 Components (Shipped)
- [x] Zero-dependency `cn()` / `cva()` (`lib/utils.ts`) & 5 reactive theme presets (`theme/tokens.ts`)
- [x] 26 core components + `nsgo-shadcn` CLI (`init`, `add`, `list`) + Showcase + Tests

## v0.2.0 — Rich Overlays, Inputs, Navigation & Date (Shipped — 40 Components)
- [x] `DropdownMenu`, `Combobox`, `Slider`, `Toggle`, `ToggleGroup`, `InputOTP`
- [x] `Breadcrumb`, `Pagination`, `HoverCard`, `Collapsible`, `ScrollArea`
- [x] `Calendar`, `DatePicker`, `Empty`

## v1.0.0 — Production Workspace Suite & Full CLI (Shipped — 50 Components)
- [x] `DataTable` (live search, column sorting, row selection, pagination, empty state)
- [x] `Sidebar` (collapsible workspace navigation rail with badges & Spring motion)
- [x] `ResizableSplit` (interactive split-pane workspace container)
- [x] `ContextMenu` & `Menubar` (desktop/mobile menu workflows with shortcuts)
- [x] `Form` (`createForm`, `FormField`, built-in `validators`)
- [x] `Drawer` (mobile-first bottom drawer with safe-area insets & swipe/backdrop dismiss)
- [x] `Carousel`, `AspectRatio`, `BarChart`
- [x] CLI `nsgo-shadcn diff` & `nsgo-shadcn update` commands for Open Code maintenance
- [x] Full headless UI test suite + CLI unit tests + macOS (`arm64`) & Web (`wasm`) release builds

## v1.1.0 — 100% shadcn/ui v4 Parity & Visual Polish (Shipped — 64 Components)
- [x] Automated upstream parity checker (`scripts/diff-shadcn.go` + `SHADCN_DIFF.md`)
- [x] 14 new shadcn/ui v4 components: `ButtonGroup`, `Spinner`, `Sonner`, `Field`, `InputGroup`, `NativeSelect`, `Item`, `NavigationMenu`, `Direction`, and the 5-component Chat suite (`Attachment`, `Bubble`, `Marker`, `Message`, `MessageScroller`)
- [x] 100% export parity (**61 / 61** upstream files, **331 / 331** exported symbols)
- [x] Native macOS AppKit visual audit & layout fixes (`ButtonGroup`, `Marker`, `MessageScroller`, `NavigationMenu`, category-ordered Prev/Next navigation)
- [x] Expanded headless UI tests covering all 64 components + CLI dependency-import verification

## Post-1.1 (v1.x)
- [ ] Remote JSON registry URLs (`nsgo-shadcn add https://...`)
- [ ] Live Web Docs & Interactive Playground hosted on GitHub Pages / Cloudflare Workers
- [ ] Submission to [Awesome NSGo](https://github.com/yldm-tech/awesome-nsgo)
