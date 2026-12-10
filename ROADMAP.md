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
- [x] 100% component file & PascalCase export parity (**61 / 61** upstream files)
- [x] Native macOS AppKit visual audit & layout fixes (`ButtonGroup`, `Marker`, `MessageScroller`, `NavigationMenu`, category-ordered Prev/Next navigation)
- [x] Expanded headless UI tests covering all 64 components + CLI dependency-import verification

## v1.2.0 — Strict shadcn/ui v4 Standard Compliance (Shipped)
- [x] **Full Export Parity (PascalCase + camelCase)**: Upgrade `scripts/diff-shadcn.go` to audit all value exports including `*Variants` and hooks (`buttonVariants`, `badgeVariants`, `toggleVariants`, `navigationMenuTriggerStyle`, `useSidebar`, `useFormField`, `useCarousel`, `VariantProps`)
- [x] **Semantic Design Token Architecture**: Remove static light-only hex overrides in `nsgo.yaml`, migrate all 64 `ui/*.tsx` components from hardcoded `zinc-*`/`white` to NSGo native dynamic `shadcnLight`/`shadcnDark` semantic tokens (`bg-background`, `text-foreground`, `bg-card`, `bg-popover`, `bg-primary`, `bg-secondary`, `bg-muted`, `text-muted-foreground`, `border-border`, `border-input`, `bg-accent`, `bg-destructive`, `bg-sidebar`, etc.)
- [x] **Compositional Overlay & Dual-Mode State**: Move `BaseDialog` into `DialogContent`/`SheetContent`/`DrawerContent` so `<Dialog><DialogTrigger /><DialogContent /></Dialog>` works compositionally; support compositional + shorthand APIs in `AlertDialog` and `Select`; support `defaultOpen`/`defaultChecked`/`defaultValue` dual-mode state and `Accordion` controlled `value`/`collapsible`/`AccordionTrigger` `children`
- [x] **Native A11y & Focus States**: Wire NSGo `accessibilityState`, `accessibilityValue`, `accessibilityLiveRegion`, `focusable`, `focusVisibleStyle`, native `disabled`, and complete `role` coverage across interactive components
- [x] **Upgraded `lib/utils.ts`**: Add `clsx`-compatible object syntax & Tailwind conflict deduplication to `cn()`, plus `className` and `VariantProps<T>` support in `cva()`
- [x] **CLI v1.2.0 Open Code Safety**: Add `components.json` config support, line-level unified diffs in `nsgo-shadcn diff`, local-modification protection (`--force`) in `nsgo-shadcn update`, and `nsgo-shadcn registry` JSON schema export

## Post-1.2 (v1.x)
- [ ] Remote JSON registry URLs (`nsgo-shadcn add https://...`)
- [ ] Live Web Docs & Interactive Playground hosted on GitHub Pages / Cloudflare Workers
- [ ] Submission to [Awesome NSGo](https://github.com/yldm-tech/awesome-nsgo)
