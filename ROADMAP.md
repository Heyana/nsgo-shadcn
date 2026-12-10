# nsgo-shadcn Roadmap

Composable, zero-dependency shadcn/ui components built natively for **NSGo TSX** (`nsgo` + `nsgo/base` + Tailwind CSS 4, zero Node.js runtime).

## v0.1.0 — Foundation, Core 26 Components & CLI (Completed)
- [x] **Core Utilities & Theme Layer**: Zero-dependency `cn()` / `cva()` (`lib/utils.ts`) and reactive multi-accent theme presets (`theme/tokens.ts`: `zinc`, `slate`, `blue`, `emerald`, `rose`) with full Light & Dark mode support.
- [x] **26 Core Components**: `Button`, `Badge`, `Card`, `Avatar`, `Kbd`, `Separator`, `Skeleton`, `Progress`, `Alert`, `Toast` / `Toaster`, `Input`, `Textarea`, `Label`, `Switch`, `Checkbox`, `RadioGroup`, `Select`, `Tabs`, `Accordion`, `Table`, `Dialog`, `AlertDialog`, `Sheet`, `Popover`, `Tooltip` (native floating `nsgo/base`), `CommandDialog`.
- [x] **Copy-into-App CLI (`cmd/nsgo-shadcn`)** + automated UI/CLI test suites + macOS & Web builds.

## v0.2.0 — Rich Overlays, Inputs, Navigation & Date (Completed — 40 Components Total)
- [x] `DropdownMenu` (shortcuts, checkable items, separators, destructive actions, backdrop dismiss)
- [x] `Combobox` (searchable select picker with live filtering)
- [x] `Slider`, `Toggle`, `ToggleGroup`, `InputOTP`
- [x] `Breadcrumb`, `Pagination`, `HoverCard` (native floating `nsgo/base`), `Collapsible`, `ScrollArea`
- [x] `Calendar` & `DatePicker` (zero-dependency pure TS month calendar + modal picker)
- [x] `Empty` state component (shadcn/ui v4)

## v0.3.0 — Data-Heavy & Platform-Adaptive Shells
- [ ] Styled `DataTable` wrapper over `nsgo/base` virtualized `DataTable`
- [ ] `Sidebar` & `Resizable` workspace layouts for desktop apps
- [ ] `ContextMenu` & `Menubar` desktop bindings
- [ ] `Form` field wrapper with lightweight schema validation helpers
- [ ] Mobile-first `NavHeader` / `BottomSheet` platform ergonomics (`ios` / `android` safe area & haptic presets)

## v0.4.0 — Ecosystem & Remote Registry
- [ ] `nsgo-shadcn diff` & `nsgo-shadcn update` for tracking local customizations
- [ ] Remote JSON registry protocol (custom team component registries)
- [ ] Live Web Docs & Interactive Playground hosted on GitHub Pages / Cloudflare Workers
- [ ] Submission to [Awesome NSGo](https://github.com/yldm-tech/awesome-nsgo)
