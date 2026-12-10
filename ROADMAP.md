# nsgo-shadcn Roadmap

Composable, zero-dependency shadcn/ui components built natively for **NSGo TSX** (`nsgo` + `nsgo/base` + Tailwind CSS 4, zero Node.js runtime).

## v0.1.0 — Foundation, Core 26 Components & CLI (Completed)
- [x] **Core Utilities & Theme Layer**: Zero-dependency `cn()` / `cva()` (`lib/utils.ts`) and reactive multi-accent theme presets (`theme/tokens.ts`: `zinc`, `slate`, `blue`, `emerald`, `rose`) with full Light & Dark mode support.
- [x] **26 Shadcn TSX Components**:
  - **Actions & Display**: `Button`, `Badge`, `Card`, `Avatar`, `Kbd`, `Separator`, `Skeleton`, `Progress`, `Alert`
  - **Forms & Controls**: `Input`, `Textarea`, `Label`, `Switch`, `Checkbox`, `RadioGroup`, `Select`
  - **Navigation, Layout & Data**: `Tabs`, `Accordion`, `Table`
  - **Overlays & Feedback**: `Dialog`, `AlertDialog` (+ native `confirmNativeAlert`), `Sheet`, `Popover`, `Tooltip`, `CommandDialog`, `Toast` / `Toaster`
- [x] **Copy-into-App CLI (`cmd/nsgo-shadcn`)**: `init`, `add <components...>`, `add --all`, `list`, `version` with automatic dependency resolution and `ui/index.ts` barrel generation.
- [x] **Interactive Showcase App & Automated Tests**: Full `App.tsx` showcase, `go tool nsgo check` TypeScript verification, `nsgotest` headless UI suite, and CLI unit tests.
- [x] **Packaging & Installation**: Global CLI install (`go install ./cmd/nsgo-shadcn`) + macOS (`macos_arm64`) and Web (`web`) showcase bundles.

## v0.2.0 — Rich Overlays & Form Ergonomics
- [ ] `DropdownMenu` & `ContextMenu` (desktop right-click + mobile action sheet adaptation)
- [ ] `Combobox` (searchable select with async filtering)
- [ ] `Slider`, `Toggle`, `ToggleGroup`, `InputOTP`
- [ ] `Breadcrumb`, `Pagination`, `HoverCard`, `ScrollArea`
- [ ] `Form` field wrapper with lightweight schema validation helpers

## v0.3.0 — Data-Heavy & Platform-Adaptive Shells
- [ ] Styled `DataTable` wrapper over `nsgo/base` virtualized `DataTable`
- [ ] `Sidebar` & `Resizable` workspace layouts for desktop apps
- [ ] `Calendar` & `DatePicker`
- [ ] Mobile-first `NavHeader` / `BottomSheet` platform ergonomics (`ios` / `android` safe area & haptic presets)

## v0.4.0 — Ecosystem & Remote Registry
- [ ] `nsgo-shadcn diff` & `nsgo-shadcn update` for tracking local customizations
- [ ] Remote JSON registry protocol (compatible with custom team component registries)
- [ ] Live Web Docs & Interactive Playground hosted on GitHub Pages / Cloudflare Workers
- [ ] Submission to [Awesome NSGo](https://github.com/yldm-tech/awesome-nsgo)
