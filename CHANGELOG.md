# Changelog

## v1.2.0 (2026-12-10)
- **True 100% shadcn/ui v4 Export Parity (345 / 345 Symbols)**: Upgraded `scripts/diff-shadcn.go` to check both PascalCase and camelCase exports and exported all 13 missing variants & hooks (`buttonVariants`, `badgeVariants`, `toggleVariants`, `tabsListVariants`, `buttonGroupVariants`, `markerVariants`, `navigationMenuTriggerStyle`, `useSidebar`, `useFormField`, `useComboboxAnchor`, `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility`).
- **Semantic Design Token Architecture**: Removed static light-only `tailwind.colors` overrides from `nsgo.yaml` and migrated `ui/*.tsx` from hardcoded `zinc-*` surfaces to NSGo's native dynamic `shadcnLight`/`shadcnDark` semantic tokens (`bg-background`, `text-foreground`, `bg-card`, `bg-popover`, `bg-primary`, `bg-secondary`, `bg-muted`, `text-muted-foreground`, `border-border`, `border-input`, `bg-accent`, `bg-destructive`).
- **Compositional Overlays & Dual-Mode State**: Moved `BaseDialog` into `DialogContent`/`SheetContent`/`DrawerContent` so `<Dialog><DialogTrigger /><DialogContent /></Dialog>` works compositionally; added compositional + shorthand support in `AlertDialog`; added `defaultOpen`/`defaultChecked`/`defaultValue`/`defaultPressed` dual-mode state and controlled `Accordion` (`value`, `onValueChange`, `collapsible`, `AccordionTrigger` `children`).
- **Native A11y & Focus States**: Wired `accessibilityState`, `accessibilityValue`, `accessibilityLiveRegion`, `focusable`, native `disabled`, and missing `role` attributes across interactive components.
- **Upgraded `lib/utils.ts` & CLI v1.2.0**: Added `clsx` object syntax, Tailwind utility conflict deduplication, and `VariantProps<T>` in `lib/utils.ts`; added `components.json`, line-level `diff`, safe `update` (`--force`), and `registry` JSON schema export in `cmd/nsgo-shadcn`.

## v1.1.0 (2026-12-10)
- **100% shadcn/ui v4 Parity (64 Components Total)**: Added 14 new components (`ButtonGroup`, `Spinner`, `Sonner`, `Field`, `InputGroup`, `NativeSelect`, `Item`, `NavigationMenu`, `Direction`, `Attachment`, `Bubble`, `Marker`, `Message`, `MessageScroller`) and completed all **331 / 331** upstream `shadcn-ui/ui` v4 exported symbols across **61 / 61** files.
- **Automated Parity Diffing**: Added `scripts/diff-shadcn.go` and `SHADCN_DIFF.md` to track API & variant parity against upstream `shadcn-ui/ui`.
- **Visual Audit & Showcase Polish**: Fixed `ButtonGroup` centering, `Marker` pill sizing, `MessageScroller` bubble alignment, `NavigationMenu` chevron clarity, category-ordered Prev/Next gallery navigation, and CLI `list` column alignment.
- **Expanded Verification**: Added headless UI tests for all 14 new components and automated CLI dependency-vs-import verification.

## v1.0.0 (2026-12-10)
- **50 Production Components**: Added `DataTable`, `Sidebar`, `ResizableSplit`, `ContextMenu`, `Menubar`, `Form` (`createForm` + `FormField` + `validators`), `Drawer`, `Carousel`, `AspectRatio`, and `BarChart`.
- **Full Open Code CLI**: Added `nsgo-shadcn diff` and `nsgo-shadcn update` alongside `init`, `add`, and `list`.
- **Workspace Showcase**: Upgraded the interactive macOS & Web showcase app with a live collapsible `Sidebar`, `Menubar`, and `v1.0 Workspace` lab.

## v0.2.0 (2026-12-10)
- Added 14 components (`DropdownMenu`, `Combobox`, `Slider`, `Toggle`, `ToggleGroup`, `InputOTP`, `Breadcrumb`, `Pagination`, `HoverCard`, `Collapsible`, `ScrollArea`, `Calendar`, `DatePicker`, `Empty`) — 40 total.

## v0.1.0 (2026-12-10)
- Initial release with 26 core shadcn/ui TSX components, zero-dependency `cn()`/`cva()`, 5 theme presets, copy-into-app CLI, native floating `Tooltip`, and backdrop-dismissable modal overlays.
