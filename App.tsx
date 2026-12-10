import {
  batch,
  colorScheme,
  effect,
  keymap,
  mount,
  Scroll,
  setColorScheme,
  signal,
  Text,
  View,
} from "nsgo";
import { Icon } from "./lib/icons";
import { CATEGORIES, createDemos } from "./showcase/catalog";
import type { ComponentDemo } from "./showcase/catalog";
import {
  activeThemePreset,
  THEME_PRESETS,
  type ThemePresetId,
} from "./theme/tokens";
import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  CommandDialog,
  Kbd,
  ModalHost,
  Separator,
  toast,
  Toaster,
} from "./ui";

const PRESET_IDS: ThemePresetId[] = ["zinc", "slate", "blue", "emerald", "rose"];

function App() {
  const activeId = signal("button");
  const viewMode = signal<"preview" | "code">("preview");
  const commandOpen = signal(false);

  const rawDemos = createDemos(() => commandOpen.set(true));
  const groupedDemos = CATEGORIES.map((cat) => ({
    category: cat,
    items: rawDemos.filter((d) => d.category === cat),
  }));
  const demos = groupedDemos.flatMap((g) => g.items);

  const demoIndexById = new Map<string, number>();
  for (let i = 0; i < demos.length; i++) {
    demoIndexById.set(demos[i].id, i);
  }

  const currentIndex = (): number => demoIndexById.get(activeId()) ?? 0;
  const currentDemo = (): ComponentDemo => demos[currentIndex()] ?? demos[0];
  const prevDemo = (): ComponentDemo | null => {
    const idx = currentIndex();
    return idx > 0 ? demos[idx - 1] : null;
  };
  const nextDemo = (): ComponentDemo | null => {
    const idx = currentIndex();
    return idx < demos.length - 1 ? demos[idx + 1] : null;
  };

  const selectDemo = (id: string) => {
    if (activeId() === id && viewMode() === "preview") return;
    batch(() => {
      activeId.set(id);
      viewMode.set("preview");
    });
  };

  const toggleScheme = () => {
    setColorScheme(colorScheme() === "dark" ? "light" : "dark");
  };

  effect(() => {
    return keymap.bind(
      {
        "mod+k": () => commandOpen.set(!commandOpen()),
        "mod+d": toggleScheme,
      },
      { when: "always", overModals: true },
    );
  });

  const commandItems = [
    ...demos.map((d) => ({
      id: `go-${d.id}`,
      label: d.name,
      group: d.category,
      onSelect: () => selectDemo(d.id),
    })),
    {
      id: "toggle-theme",
      label: "Toggle Light / Dark Mode",
      group: "Theme",
      shortcut: "⌘D",
      onSelect: toggleScheme,
    },
  ];

  return (
    <View class="h-full w-full flex-col bg-background">
      {/* Minimal shadcn-style 52px Topbar */}
      <View class="h-13 w-full flex-row items-center justify-between border-b border-border bg-background px-5">
        {/* Left: Brand */}
        <View class="flex-row items-center gap-2.5">
          <View class="size-5 items-center justify-center rounded-md bg-primary">
            <Text class="font-mono text-[10px] font-bold text-primary-foreground">
              //
            </Text>
          </View>
          <Text class="text-sm font-semibold tracking-tight text-foreground">
            nsgo/ui
          </Text>
          <Badge variant="secondary" label="v1.2.0" />
          <Text class="text-xs text-muted-foreground">
            64 components
          </Text>
        </View>

        {/* Right: Search Trigger + Compact Theme Dots + Mode Toggle */}
        <View class="flex-row items-center gap-3">
          <View
            testID="open-command-btn"
            onPress={() => commandOpen.set(true)}
            class="h-8 w-56 flex-row items-center justify-between rounded-md border border-border bg-muted/40 px-3 hover:bg-muted"
          >
            <View class="flex-row items-center gap-2">
              <Icon name="search" size={13} tone="muted" />
              <Text class="text-xs text-muted-foreground">
                Search components...
              </Text>
            </View>
            <Kbd keys="⌘K" />
          </View>

          <Separator orientation="vertical" class="h-4" />

          {/* Static Theme Accent Dots with fine-grained border reactivity */}
          <View class="flex-row items-center gap-1.5">
            {PRESET_IDS.map((pid) => {
              const preset = THEME_PRESETS[pid];
              return (
                <View
                  testID={`theme-${pid}`}
                  onPress={() => activeThemePreset.set(pid)}
                  class={
                    activeThemePreset() === pid
                      ? "size-5 items-center justify-center rounded-full border border-foreground"
                      : "size-5 items-center justify-center rounded-full border border-transparent hover:border-border"
                  }
                >
                  <View class={`size-3 rounded-full ${preset.accentDot}`} />
                </View>
              );
            })}
          </View>

          <Separator orientation="vertical" class="h-4" />

          <Button
            testID="theme-mode-btn"
            variant="ghost"
            size="sm"
            onPress={toggleScheme}
          >
            <Icon
              name={() => (colorScheme() === "dark" ? "sun" : "moon")}
              size={14}
              tone="muted"
            />
            <Text class="text-xs font-medium text-foreground">
              {() => (colorScheme() === "dark" ? "Light" : "Dark")}
            </Text>
          </Button>
        </View>
      </View>

      {/* Main Workspace: Left Component Index + Right Spacious Stage */}
      <View class="flex-1 flex-row overflow-hidden">
        {/* Static Left Scrollable Component Sidebar — zero teardown on route switch */}
        <View class="h-full w-56 border-r border-border bg-background">
          <Scroll class="h-full w-full">
            <View class="gap-5 px-3 py-5">
              {groupedDemos.map((group) => (
                <View class="gap-1">
                  <Text class="px-2.5 pb-1 text-xs font-semibold text-foreground">
                    {group.category}
                  </Text>
                  {group.items.map((item) => (
                    <View
                      testID={`nav-${item.id}`}
                      onPress={() => selectDemo(item.id)}
                      class={
                        activeId() === item.id
                          ? "w-full rounded-md bg-muted px-2.5 py-1.5"
                          : "w-full rounded-md bg-transparent px-2.5 py-1.5 hover:bg-muted/60"
                      }
                    >
                      <Text
                        class={
                          activeId() === item.id
                            ? "text-xs font-medium text-accent-foreground"
                            : "text-xs text-muted-foreground"
                        }
                      >
                        {item.name}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </Scroll>
        </View>

        {/* Right Spacious Component Preview & Code Stage — fine-grained updates */}
        <Scroll class="h-full flex-1 bg-background">
          <View class="mx-auto w-full max-w-3xl gap-6 px-10 py-8">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbItem>
                <BreadcrumbLink
                  label="Components"
                  onPress={() => selectDemo("button")}
                />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Text class="text-xs font-medium text-muted-foreground">
                    {() => currentDemo().category}
                  </Text>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  {() => currentDemo().name}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </Breadcrumb>

            {/* Component Title & Description */}
            <View class="gap-1.5">
              <Text class="text-3xl font-bold tracking-tight text-foreground">
                {() => currentDemo().name}
              </Text>
              <Text class="text-sm text-muted-foreground">
                {() => currentDemo().description}
              </Text>
            </View>

            {/* CLI Install Bar */}
            <View class="flex-row items-center justify-between rounded-lg border border-border bg-muted/50 px-3.5 py-2">
              <View class="flex-row items-center gap-2">
                <Text class="font-mono text-xs text-muted-foreground">$</Text>
                <Text class="font-mono text-xs text-foreground">
                  {() => `nsgo-shadcn add ${currentDemo().id}`}
                </Text>
              </View>
              <Button
                testID="copy-cli-btn"
                variant="ghost"
                size="sm"
                label="Copy"
                onPress={() =>
                  toast({
                    title: "CLI command ready",
                    description: `nsgo-shadcn add ${currentDemo().id}`,
                    variant: "success",
                  })
                }
              />
            </View>

            {/* Preview / Code Switcher */}
            <View class="gap-3">
              <View class="flex-row items-center justify-between border-b border-border">
                <View class="flex-row items-center gap-5">
                  <View
                    testID="stage-tab-preview"
                    onPress={() => viewMode.set("preview")}
                    class={
                      viewMode() === "preview"
                        ? "border-b-2 border-foreground pb-2.5"
                        : "border-b-2 border-transparent pb-2.5"
                    }
                  >
                    <Text
                      class={
                        viewMode() === "preview"
                          ? "text-xs font-semibold text-foreground"
                          : "text-xs font-medium text-muted-foreground"
                      }
                    >
                      Preview
                    </Text>
                  </View>
                  <View
                    testID="stage-tab-code"
                    onPress={() => viewMode.set("code")}
                    class={
                      viewMode() === "code"
                        ? "border-b-2 border-foreground pb-2.5"
                        : "border-b-2 border-transparent pb-2.5"
                    }
                  >
                    <Text
                      class={
                        viewMode() === "code"
                          ? "text-xs font-semibold text-foreground"
                          : "text-xs font-medium text-muted-foreground"
                      }
                    >
                      Code
                    </Text>
                  </View>
                </View>

                <Text class="pb-2.5 font-mono text-[11px] text-muted-foreground">
                  {() => `ui/${currentDemo().id}.tsx`}
                </Text>
              </View>

              {/* Only the inner preview/code canvas swaps on route or mode change */}
              {() =>
                viewMode() === "preview" ? (
                  <View class="min-h-80 w-full items-center justify-center rounded-xl border border-border bg-card p-10">
                    {currentDemo().render()}
                  </View>
                ) : (
                  <View class="w-full rounded-xl border border-border bg-muted/40 p-5">
                    <Text class="font-mono text-xs leading-5 text-foreground">
                      {currentDemo().usage}
                    </Text>
                  </View>
                )
              }
            </View>

            {/* Prev / Next Footer */}
            <View class="flex-row items-center justify-between border-t border-border pt-6">
              <View>
                <If when={Boolean(prevDemo())}>
                  <Button
                    testID="nav-prev-btn"
                    variant="outline"
                    size="sm"
                    onPress={() => {
                      const p = prevDemo();
                      if (p) selectDemo(p.id);
                    }}
                  >
                    <Icon name="arrow-left" size={13} tone="muted" />
                    <Text class="text-xs font-medium text-foreground">
                      {() => prevDemo()?.name ?? ""}
                    </Text>
                  </Button>
                </If>
              </View>
              <View>
                <If when={Boolean(nextDemo())}>
                  <Button
                    testID="nav-next-btn"
                    variant="outline"
                    size="sm"
                    onPress={() => {
                      const n = nextDemo();
                      if (n) selectDemo(n.id);
                    }}
                  >
                    <Text class="text-xs font-medium text-foreground">
                      {() => nextDemo()?.name ?? ""}
                    </Text>
                    <Icon name="arrow-right" size={13} tone="muted" />
                  </Button>
                </If>
              </View>
            </View>
          </View>
        </Scroll>
      </View>

      {/* Global Command Palette (searches all 64 components) */}
      <CommandDialog
        testID="demo-command"
        open={commandOpen}
        onOpenChange={(v) => commandOpen.set(v)}
        placeholder="Search 64 components..."
        items={commandItems}
      />

      {/* Global Imperative Modal Host & Toaster */}
      <ModalHost />
      <Toaster />
    </View>
  );
}

mount(App);
