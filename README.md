# nsgo-shadcn

Production-ready, zero-dependency **shadcn/ui** component library (**64 components**, **100% shadcn/ui v4 parity**) & copy-into-app CLI for **NSGo TSX** — built on `nsgo`, `nsgo/base`, and Tailwind CSS 4 with native platform views and **no Node.js runtime**.

## Highlights

- **100% shadcn/ui v4 Parity**: Matches all **61 / 61** upstream `shadcn-ui/ui` v4 components and **345 / 345** exported symbols (verified by `scripts/diff-shadcn.go` in [SHADCN_DIFF.md](SHADCN_DIFF.md)), plus 3 NSGo-native additions (`DataTable`, `DatePicker`, `Toast`) for **64 components total**.
- **Complete 10-Category Suite**: Actions, Forms, Date, Display, Data, Feedback, Overlays, Navigation, Layout, and Chat (`Attachment`, `Bubble`, `Marker`, `Message`, `MessageScroller`) — using native anchored `nsgo/base` primitives for overlays, tooltips, sliders, and inputs.
- **Zero Runtime Dependencies**: Custom Goja-safe `cn()` and `cva()` in `lib/utils.ts` — no `clsx`, `tailwind-merge`, or Node toolchain required.
- **Full Open Code CLI**: `init`, `add`, `diff`, `update`, `registry`, and `list` with automatic dependency resolution and `ui/index.ts` barrel generation.
- **Native Signal Reactivity & Themes**: Built for NSGo TSX signals (`MaybeAccessor<T>`, `classList`, `LayoutAnimation.Presets.spring`), with 5 live accent presets (`zinc`, `slate`, `blue`, `emerald`, `rose`) and full Light/Dark mode.

## Install CLI

```sh
go install github.com/Heyana/nsgo-shadcn/cmd/nsgo-shadcn@v1.2.0
```

## Quick Start

```sh
# Initialize core helpers & theme tokens in an NSGo TSX project
nsgo-shadcn init

# Copy specific components (dependencies auto-resolved)
nsgo-shadcn add button card data-table form dialog navigation-menu message

# Or copy all 64 components
nsgo-shadcn add --all

# Inspect local edits & upgrade cleanly
nsgo-shadcn diff
nsgo-shadcn update
```

## Development & Verification

```sh
go tool nsgo check
go tool nsgo test
go test ./cmd/nsgo-shadcn/...
go run ./scripts/diff-shadcn.go
go tool nsgo dev
go tool nsgo build -target macos_arm64
go tool nsgo build -target web
```

See [SHADCN_DIFF.md](SHADCN_DIFF.md), [ROADMAP.md](ROADMAP.md), and [CHANGELOG.md](CHANGELOG.md) for details.

## License

MIT License. See [LICENSE](LICENSE).
