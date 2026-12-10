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

## Post-1.0 (v1.x)
- [ ] Remote JSON registry URLs (`nsgo-shadcn add https://...`)
- [ ] Live Web Docs & Interactive Playground hosted on GitHub Pages / Cloudflare Workers
- [ ] Submission to [Awesome NSGo](https://github.com/yldm-tech/awesome-nsgo)
