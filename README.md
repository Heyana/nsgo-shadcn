# nsgo-shadcn

Composable, zero-dependency **shadcn/ui** components for **NSGo TSX** — built on `nsgo`, `nsgo/base`, and Tailwind CSS 4 with native platform views and **no Node.js runtime**.

> Open Code for NSGo TSX: copy components directly into your project via `nsgo-shadcn add`, customize Tailwind classes freely, and ship native macOS, iOS, Android, Windows, Linux, and Web apps.

## Features

- **40 Ready-to-Use Components**: `Button`, `Badge`, `Card`, `Input`, `Textarea`, `Label`, `Separator`, `Skeleton`, `Alert`, `Avatar`, `Kbd`, `Progress`, `Switch`, `Checkbox`, `RadioGroup`, `Select`, `Tabs`, `Accordion`, `Table`, `Dialog`, `AlertDialog`, `Sheet`, `Popover`, `Tooltip`, `CommandDialog`, `Toast` / `Toaster`.
- **Zero Runtime Dependencies**: Custom Goja-safe `cn()` and `cva()` in `lib/utils.ts` — no `clsx`, `tailwind-merge`, or Node toolchain required.
- **Native Signal Reactivity**: Designed for NSGo TSX's fine-grained signals (`MaybeAccessor<T>`, `classList`, `If`/`Each`, `LayoutAnimation.Presets.spring`).
- **Live Theme Presets & Dark Mode**: 5 built-in presets (`zinc`, `slate`, `blue`, `emerald`, `rose`) with full `dark:` support.
- **Copy-into-App CLI**: `nsgo-shadcn init` and `nsgo-shadcn add` resolve component dependencies automatically and update `ui/index.ts`.

## Install CLI

```sh
go install github.com/Heyana/nsgo-shadcn/cmd/nsgo-shadcn@latest
```

Or from a local clone:

```sh
go install ./cmd/nsgo-shadcn
```

## Quick Start

Inside any NSGo TSX app:

```sh
nsgo-shadcn init
nsgo-shadcn add button card input dialog toast
# or install all 40 components at once:
nsgo-shadcn add --all
```

Use components directly in `App.tsx`:

```tsx
import { mount, signal, View } from "nsgo";
import { Button, Card, CardContent, CardHeader, CardTitle, toast, Toaster } from "./ui";

function App() {
  const count = signal(0);
  return (
    <View class="flex-1 items-center justify-center bg-zinc-50 p-6 dark:bg-zinc-950">
      <Card class="w-full max-w-sm">
        <CardHeader>
          <CardTitle text="Hello NSGo Shadcn" />
        </CardHeader>
        <CardContent class="gap-3">
          <Button
            label={() => `Pressed ${count()} times`}
            onPress={() => {
              count.update((n) => n + 1);
              toast({ title: "Clicked!", variant: "success" });
            }}
          />
        </CardContent>
      </Card>
      <Toaster />
    </View>
  );
}

mount(App);
```

## Development & Verification

```sh
# Type-check Go + TSX
go tool nsgo check

# Run headless UI tests + CLI unit tests
go tool nsgo test
go test ./cmd/nsgo-shadcn/...

# Run interactive showcase locally
go tool nsgo dev

# Build macOS & Web showcase packages
go tool nsgo build -target macos_arm64
go tool nsgo build -target web
```

See [ROADMAP.md](ROADMAP.md) for upcoming components and milestones.

## License

MIT License. See [LICENSE](LICENSE).
