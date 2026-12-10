import {
  colorScheme,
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
  const demos = CATEGORIES.flatMap((cat) => rawDemos.filter((d) => d.category === cat));

  const currentIndex = (): number => {
    const idx = demos.findIndex((d) => d.id === activeId());
    return idx >= 0 ? idx : 0;
  };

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
    activeId.set(id);
    viewMode.set("preview");
  };

  const toggleScheme = () => {
    setColorScheme(colorScheme() === "dark" ? "light" : "dark");
  };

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
    <View class="h-full w-full flex-col bg-white dark:bg-zinc-950">
      {/* Minimal shadcn-style 52px Topbar */}
      <View class="h-13 w-full flex-row items-center justify-between border-b border-zinc-200 bg-white px-5 dark:border-zinc-800 dark:bg-zinc-950">
        {/* Left: Brand */}
        <View class="flex-row items-center gap-2.5">
          <View class="size-5 items-center justify-center rounded-md bg-zinc-900 dark:bg-zinc-50">
            <Text class="font-mono text-[10px] font-bold text-white dark:text-zinc-950">
              //
            </Text>
          </View>
          <Text class="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            nsgo/ui
          </Text>
          <Badge variant="secondary" label="v1.1.0" />
          <Text class="text-xs text-zinc-400 dark:text-zinc-500">
            64 components
          </Text>
        </View>

        {/* Right: Search Trigger + Compact Theme Dots + Mode Toggle */}
        <View class="flex-row items-center gap-3">
          <View
            testID="open-command-btn"
            onPress={() => commandOpen.set(true)}
            class="h-8 w-56 flex-row items-center justify-between rounded-md border border-zinc-200 bg-zinc-50/70 px-3 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/80"
          >
            <View class="flex-row items-center gap-2">
              <Icon name="search" size={13} tone="muted" />
              <Text class="text-xs text-zinc-400 dark:text-zinc-500">
                Search components...
              </Text>
            </View>
            <Kbd keys="⌘K" />
          </View>

          <Separator orientation="vertical" class="h-4" />

          {/* Compact Theme Accent Dots */}
          <View class="flex-row items-center gap-1.5">
            {() =>
              PRESET_IDS.map((pid) => {
                const preset = THEME_PRESETS[pid];
                const selected = activeThemePreset() === pid;
                return (
                  <View
                    testID={`theme-${pid}`}
                    onPress={() => activeThemePreset.set(pid)}
                    class={
                      selected
                        ? "size-5 items-center justify-center rounded-full border border-zinc-900 dark:border-zinc-100"
                        : "size-5 items-center justify-center rounded-full border border-transparent hover:border-zinc-300 dark:hover:border-zinc-700"
                    }
                  >
                    <View class={`size-3 rounded-full ${preset.accentDot}`} />
                  </View>
                );
              })
            }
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
            <Text class="text-xs font-medium text-zinc-900 dark:text-zinc-100">
              {() => (colorScheme() === "dark" ? "Light" : "Dark")}
            </Text>
          </Button>
        </View>
      </View>

      {/* Main Workspace: Left Component Index + Right Spacious Stage */}
      <View class="flex-1 flex-row overflow-hidden">
        {/* Left Scrollable Component Sidebar */}
        <View class="h-full w-56 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <Scroll class="h-full w-full">
            <View class="gap-5 px-3 py-5">
              {() =>
                CATEGORIES.map((cat) => {
                  const groupDemos = demos.filter((d) => d.category === cat);
                  return (
                    <View class="gap-1">
                      <Text class="px-2.5 pb-1 text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                        {cat}
                      </Text>
                      {groupDemos.map((item) => {
                        const active = activeId() === item.id;
                        return (
                          <View
                            testID={`nav-${item.id}`}
                            onPress={() => selectDemo(item.id)}
                            class={
                              active
                                ? "w-full rounded-md bg-zinc-100 px-2.5 py-1.5 dark:bg-zinc-800/80"
                                : "w-full rounded-md bg-transparent px-2.5 py-1.5 hover:bg-zinc-100/60 dark:hover:bg-zinc-900"
                            }
                          >
                            <Text
                              class={
                                active
                                  ? "text-xs font-medium text-zinc-950 dark:text-zinc-50"
                                  : "text-xs text-zinc-500 dark:text-zinc-400"
                              }
                            >
                              {item.name}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  );
                })
              }
            </View>
          </Scroll>
        </View>

        {/* Right Spacious Component Preview & Code Stage */}
        <Scroll class="h-full flex-1 bg-white dark:bg-zinc-950">
          {() => {
            const demo = currentDemo();
            const prev = prevDemo();
            const next = nextDemo();
            const mode = viewMode();

            return (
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
                    <BreadcrumbLink label={demo.category} />
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage label={demo.name} />
                  </BreadcrumbItem>
                </Breadcrumb>

                {/* Component Title & Description */}
                <View class="gap-1.5">
                  <Text class="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {demo.name}
                  </Text>
                  <Text class="text-sm text-zinc-500 dark:text-zinc-400">
                    {demo.description}
                  </Text>
                </View>

                {/* CLI Install Bar */}
                <View class="flex-row items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-900">
                  <View class="flex-row items-center gap-2">
                    <Text class="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      $
                    </Text>
                    <Text class="font-mono text-xs text-zinc-800 dark:text-zinc-200">
                      {`nsgo-shadcn add ${demo.id}`}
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
                        description: `nsgo-shadcn add ${demo.id}`,
                        variant: "success",
                      })
                    }
                  />
                </View>

                {/* Preview / Code Switcher */}
                <View class="gap-3">
                  <View class="flex-row items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
                    <View class="flex-row items-center gap-5">
                      <View
                        testID="stage-tab-preview"
                        onPress={() => viewMode.set("preview")}
                        class={
                          mode === "preview"
                            ? "border-b-2 border-zinc-950 pb-2.5 dark:border-zinc-50"
                            : "border-b-2 border-transparent pb-2.5"
                        }
                      >
                        <Text
                          class={
                            mode === "preview"
                              ? "text-xs font-semibold text-zinc-950 dark:text-zinc-50"
                              : "text-xs font-medium text-zinc-500 dark:text-zinc-400"
                          }
                        >
                          Preview
                        </Text>
                      </View>
                      <View
                        testID="stage-tab-code"
                        onPress={() => viewMode.set("code")}
                        class={
                          mode === "code"
                            ? "border-b-2 border-zinc-950 pb-2.5 dark:border-zinc-50"
                            : "border-b-2 border-transparent pb-2.5"
                        }
                      >
                        <Text
                          class={
                            mode === "code"
                              ? "text-xs font-semibold text-zinc-950 dark:text-zinc-50"
                              : "text-xs font-medium text-zinc-500 dark:text-zinc-400"
                          }
                        >
                          Code
                        </Text>
                      </View>
                    </View>

                    <Text class="pb-2.5 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                      {`ui/${demo.id}.tsx`}
                    </Text>
                  </View>

                  {/* Preview Canvas */}
                  {mode === "preview" ? (
                    <View class="min-h-80 w-full items-center justify-center rounded-xl border border-zinc-200 bg-white p-10 dark:border-zinc-800 dark:bg-zinc-950">
                      {demo.render()}
                    </View>
                  ) : (
                    <View class="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-5 dark:bg-zinc-900">
                      <Text class="font-mono text-xs leading-5 text-zinc-100">
                        {demo.usage}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Prev / Next Footer */}
                <View class="flex-row items-center justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800">
                  <View>
                    {prev ? (
                      <Button
                        testID="nav-prev-btn"
                        variant="outline"
                        size="sm"
                        onPress={() => selectDemo(prev.id)}
                      >
                        <Icon name="arrow-left" size={13} tone="muted" />
                        <Text class="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                          {prev.name}
                        </Text>
                      </Button>
                    ) : null}
                  </View>
                  <View>
                    {next ? (
                      <Button
                        testID="nav-next-btn"
                        variant="outline"
                        size="sm"
                        onPress={() => selectDemo(next.id)}
                      >
                        <Text class="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                          {next.name}
                        </Text>
                        <Icon name="arrow-right" size={13} tone="muted" />
                      </Button>
                    ) : null}
                  </View>
                </View>
              </View>
            );
          }}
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
