# nsgo-shadcn

Production-ready, zero-dependency **shadcn/ui** component library (50 components) & copy-into-app CLI for **NSGo TSX** — built on `nsgo`, `nsgo/base`, and Tailwind CSS 4 with native platform views and **no Node.js runtime**.

## Highlights

- **50 Production Components** across Actions, Display, Data, Layout, Forms, Date, Navigation, Feedback, and Overlays — including `DataTable`, `Sidebar`, `ResizableSplit`, `Menubar`, `ContextMenu`, `Form` validation, `Drawer`, `Calendar`, `DatePicker`, `Combobox`, `CommandDialog`, `BarChart`, and `Carousel`.
- **Zero Runtime Dependencies**: Custom Goja-safe `cn()` and `cva()` in `lib/utils.ts` — no `clsx`, `tailwind-merge`, or Node toolchain required.
- **Full Open Code CLI**: `init`, `add`, `diff`, `update`, and `list` with automatic dependency resolution and `ui/index.ts` barrel generation.
- **Native Signal Reactivity & Themes**: Built for NSGo TSX signals (`MaybeAccessor<T>`, `classList`, `LayoutAnimation.Presets.spring`), with 5 live accent presets (`zinc`, `slate`, `blue`, `emerald`, `rose`) and full Light/Dark mode.

## Install CLI

```sh
go install github.com/Heyana/nsgo-shadcn/cmd/nsgo-shadcn@v1.0.0
```

## Quick Start

```sh
# Initialize core helpers & theme tokens in an NSGo TSX project
nsgo-shadcn init

# Copy specific components (dependencies auto-resolved)
nsgo-shadcn add button card data-table form dialog toast

# Or copy all 50 components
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
go tool nsgo dev
go tool nsgo build -target macos_arm64
go tool nsgo build -target web
```

See [ROADMAP.md](ROADMAP.md) and [CHANGELOG.md](CHANGELOG.md) for details.

## License

MIT License. See [LICENSE](LICENSE).
