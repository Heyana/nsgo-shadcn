import {
  colorScheme,
  mount,
  safeAreaInsets,
  Scroll,
  setColorScheme,
  signal,
  Text,
  View,
} from "nsgo";
import { activeThemePreset, THEME_PRESETS, type ThemePresetId } from "./theme/tokens";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertTitle,
  AspectRatio,
  Avatar,
  AvatarFallback,
  Badge,
  BarChart,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  CommandDialog,
  ContextMenu,
  createForm,
  DataTable,
  DatePicker,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DropdownMenu,
  Empty,
  FormField,
  HoverCard,
  Input,
  InputOTP,
  Kbd,
  Label,
  Menubar,
  Pagination,
  Popover,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ResizableSplit,
  ScrollArea,
  Select,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Sidebar,
  Skeleton,
  Slider,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  toast,
  Toaster,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  validators,
} from "./ui";

const THEME_LIST: ThemePresetId[] = ["zinc", "slate", "blue", "emerald", "rose"];

const FRAMEWORKS = [
  { value: "nsgo-tsx", label: "NSGo TSX", description: "Native views + Tailwind CSS 4" },
  { value: "nsgo-go", label: "NSGo Go", description: "Pure Go reactive UI" },
  { value: "mixed", label: "Mixed Go + TSX", description: "Go services + TSX interface" },
];

const TARGET_PLATFORMS = [
  { value: "macos", label: "macOS (AppKit)", description: "Native Apple Silicon desktop" },
  { value: "ios", label: "iOS (UIKit)", description: "iPhone & iPad native views" },
  { value: "android", label: "Android (View)", description: "Native Android APK" },
  { value: "windows", label: "Windows (Direct2D)", description: "Native Windows desktop" },
  { value: "web", label: "Web (WASM)", description: "Browser bundle via WebAssembly" },
];

const INVOICES = [
  { id: "INV-001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { id: "INV-002", status: "Pending", method: "Bank Transfer", amount: "$150.00" },
  { id: "INV-003", status: "Paid", method: "Apple Pay", amount: "$350.00" },
  { id: "INV-004", status: "Unpaid", method: "Wire", amount: "$450.00" },
];

interface ReleaseRow {
  id: string;
  version: string;
  target: string;
  status: string;
  size: string;
}

const RELEASES: ReleaseRow[] = [
  { id: "r1", version: "v1.0.0", target: "macOS arm64", status: "Published", size: "9.3 MB" },
  { id: "r2", version: "v1.0.0", target: "Web WASM", status: "Published", size: "32.0 MB" },
  { id: "r3", version: "v1.0.0", target: "iOS arm64", status: "Ready", size: "11.4 MB" },
  { id: "r4", version: "v1.0.0", target: "Android APK", status: "Ready", size: "14.2 MB" },
  { id: "r5", version: "v0.2.0", target: "macOS arm64", status: "Archived", size: "9.1 MB" },
  { id: "r6", version: "v0.1.0", target: "macOS arm64", status: "Archived", size: "8.8 MB" },
];

const CHART_DATA = [
  { label: "Mon", value: 38 },
  { label: "Tue", value: 64 },
  { label: "Wed", value: 52 },
  { label: "Thu", value: 89 },
  { label: "Fri", value: 76 },
  { label: "Sat", value: 94 },
];

const CHANGELOG_ITEMS = [
  "v1.0.0 — 50 production components + CLI diff & update",
  "DataTable (search, sort, selection, pagination)",
  "Sidebar, ResizableSplit, Menubar, ContextMenu",
  "Form validation (createForm + FormField + validators)",
  "Drawer, Carousel, AspectRatio & BarChart",
];

const SIDEBAR_ITEMS = [
  { id: "components", label: "Components", icon: "◈", badge: "10" },
  { id: "forms", label: "Forms & Controls", icon: "▤", badge: "9" },
  { id: "overlays", label: "Overlays & Menus", icon: "◫", badge: "10" },
  { id: "v2", label: "Inputs & Date", icon: "◷", badge: "11" },
  { id: "workspace", label: "v1.0 Workspace", icon: "✦", badge: "10" },
];

function App() {
  const isDark = () => colorScheme() === "dark";
  const insets = safeAreaInsets();

  // Workspace navigation state
  const activeTab = signal("workspace");
  const sidebarCollapsed = signal(false);

  // Interactive demo state (v0.1.0)
  const pressCount = signal(0);
  const projectName = signal("nsgo-shadcn");
  const bio = signal("Composable, zero-dependency shadcn/ui components for NSGo TSX.");
  const notifications = signal(true);
  const acceptTerms = signal(true);
  const deployPlan = signal("pro");
  const framework = signal("nsgo-tsx");
  const progressVal = signal(68);

  // Interactive demo state (v0.2.0)
  const targetPlatform = signal("macos");
  const volume = signal(55);
  const boldOn = signal(true);
  const alignMode = signal<string | string[]>("left");
  const otpCode = signal("2026");
  const currentPage = signal(2);
  const selectedDate = signal("2026-12-10");
  const showStatusBar = signal(true);

  // Interactive demo state (v1.0.0 Form)
  const inviteForm = createForm(
    { name: "", email: "" },
    {
      name: [validators.required("Name is required."), validators.minLength(2)],
      email: [validators.required("Email is required."), validators.email()],
    },
  );

  // Overlays state
  const dialogOpen = signal(false);
  const alertOpen = signal(false);
  const sheetOpen = signal(false);
  const drawerOpen = signal(false);
  const popoverOpen = signal(false);
  const commandOpen = signal(false);

  const toggleThemeMode = () => {
    setColorScheme(isDark() ? "light" : "dark");
  };

  const commandItems = [
    {
      id: "toggle-dark",
      group: "Theme",
      label: "Toggle Light / Dark Mode",
      shortcut: "⌘D",
      onSelect: toggleThemeMode,
    },
    {
      id: "open-drawer",
      group: "Overlays",
      label: "Open Bottom Drawer",
      shortcut: "⌘B",
      onSelect: () => drawerOpen.set(true),
    },
    {
      id: "open-sheet",
      group: "Overlays",
      label: "Open Side Sheet",
      shortcut: "⌘S",
      onSelect: () => sheetOpen.set(true),
    },
    {
      id: "trigger-toast",
      group: "Feedback",
      label: "Send Success Toast",
      shortcut: "⌘T",
      onSelect: () =>
        toast({
          title: "Command executed",
          description: "Triggered directly from the Command Palette.",
          variant: "success",
        }),
    },
  ];

  const menuItems = () => [
    {
      id: "profile",
      label: "Profile",
      shortcut: "⇧⌘P",
      onSelect: () => dialogOpen.set(true),
    },
    {
      id: "statusbar",
      label: "Show Status Bar",
      checked: showStatusBar(),
      onSelect: () => showStatusBar.update((v) => !v),
    },
    { id: "sep-1", separator: true },
    {
      id: "drawer",
      label: "Bottom Drawer",
      shortcut: "⌘B",
      onSelect: () => drawerOpen.set(true),
    },
    {
      id: "reset",
      label: "Reset Demo",
      destructive: true,
      onSelect: () => alertOpen.set(true),
    },
  ];

  const menubarMenus = [
    {
      id: "file",
      label: "File",
      items: [
        { id: "new", label: "New Component", shortcut: "⌘N", onSelect: () => toast({ title: "nsgo-shadcn add ..." }) },
        { id: "drawer", label: "Open Drawer", shortcut: "⌘B", onSelect: () => drawerOpen.set(true) },
      ],
    },
    {
      id: "view",
      label: "View",
      items: [
        { id: "sidebar", label: "Toggle Sidebar", shortcut: "⌘\\", onSelect: () => sidebarCollapsed.update((v) => !v) },
        { id: "theme", label: "Toggle Dark Mode", shortcut: "⌘D", onSelect: toggleThemeMode },
      ],
    },
    {
      id: "help",
      label: "Help",
      items: [
        { id: "ver", label: "nsgo-shadcn v1.0.0", onSelect: () => toast({ title: "nsgo-shadcn v1.0.0", description: "50 zero-dependency TSX components." }) },
      ],
    },
  ];

  const carouselSlides = [
    {
      id: "s1",
      render: () => (
        <View class="gap-1">
          <Badge label="Slide 1 / 3" />
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            50 Native Shadcn Components
          </Text>
          <Text class="text-xs text-zinc-500 dark:text-zinc-400">
            Zero Node runtime dependencies, compiled ahead with Go &amp; Tailwind CSS 4.
          </Text>
        </View>
      ),
    },
    {
      id: "s2",
      render: () => (
        <View class="gap-1">
          <Badge variant="success" label="Slide 2 / 3" />
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Open Code CLI (init / add / diff / update)
          </Text>
          <Text class="text-xs text-zinc-500 dark:text-zinc-400">
            Copy components directly into your repo, track local diffs, and upgrade on your schedule.
          </Text>
        </View>
      ),
    },
    {
      id: "s3",
      render: () => (
        <View class="gap-1">
          <Badge variant="outline" label="Slide 3 / 3" />
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Desktop &amp; Mobile Adaptive
          </Text>
          <Text class="text-xs text-zinc-500 dark:text-zinc-400">
            Native macOS, iOS, Android, Windows, Linux &amp; Web from one TSX codebase.
          </Text>
        </View>
      ),
    },
  ];

  return (
    <View class="relative flex-1 bg-zinc-50 dark:bg-zinc-950">
      <Scroll class="flex-1">
        <View
          class="mx-auto w-full max-w-6xl gap-5 p-6"
          style={{ paddingTop: 20 + insets().top, paddingBottom: 48 + insets().bottom }}
        >
          {/* Top Menubar + Header */}
          <View class="flex-row flex-wrap items-center justify-between gap-3">
            <View class="flex-row flex-wrap items-center gap-3">
              <Menubar testID="demo-menubar" menus={menubarMenus} />
              <View class="flex-row items-center gap-2">
                <Badge label="v1.0.0" />
                <Badge variant="success" label="50 Components" />
              </View>
            </View>

            <View class="flex-row items-center gap-2">
              <Button
                testID="open-command-btn"
                variant="outline"
                size="sm"
                onPress={() => commandOpen.set(true)}
              >
                <Text class="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                  Command
                </Text>
                <Kbd keys="⌘K" />
              </Button>
              <Button
                testID="theme-mode-btn"
                variant="outline"
                size="sm"
                label={() => (isDark() ? "Light Mode" : "Dark Mode")}
                onPress={toggleThemeMode}
              />
            </View>
          </View>

          {/* Theme Preset Switcher */}
          <Card class="flex-row flex-wrap items-center justify-between gap-3 px-5 py-3.5">
            <View class="flex-row flex-wrap items-center gap-2">
              <Text class="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Theme Accent
              </Text>
              <Each of={THEME_LIST} key={(id) => id}>
                {(id) => {
                  const preset = THEME_PRESETS[id()];
                  const selected = () => activeThemePreset() === id();
                  return (
                    <View
                      testID={`theme-${id()}`}
                      onPress={() => activeThemePreset.set(id())}
                      class="flex-row items-center gap-1.5 rounded-md border px-2.5 py-1 transition-all active:scale-95"
                      classList={{
                        "border-zinc-900 bg-zinc-100 dark:border-zinc-100 dark:bg-zinc-800": selected(),
                        "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950": !selected(),
                      }}
                    >
                      <View class={`size-2.5 rounded-full ${preset.accentDot}`} />
                      <Text class="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        {preset.label}
                      </Text>
                    </View>
                  );
                }}
              </Each>
            </View>

            <View class="flex-row items-center gap-2">
              <HoverCard
                trigger={
                  <Avatar size="sm">
                    <AvatarFallback text="NS" />
                  </Avatar>
                }
              >
                <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  @nsgo-shadcn v1.0.0
                </Text>
                <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                  50 production TSX components with zero Node runtime dependencies.
                </Text>
              </HoverCard>
              <Tooltip content="Zero Node runtime dependencies">
                <Badge variant="secondary" label="Goja Ready" />
              </Tooltip>
            </View>
          </Card>

          {/* Main Workspace: Sidebar + Content */}
          <View class="gap-5 md:flex-row md:items-start">
            <Sidebar
              testID="demo-sidebar"
              title="nsgo-shadcn"
              subtitle="v1.0.0 · 50 UI"
              items={SIDEBAR_ITEMS}
              activeId={activeTab}
              onSelect={(id) => activeTab.set(id)}
              collapsed={sidebarCollapsed}
              onToggleCollapse={() => sidebarCollapsed.update((v) => !v)}
              footer={
                <Button
                  size="sm"
                  variant="outline"
                  label="Open Drawer"
                  onPress={() => drawerOpen.set(true)}
                />
              }
            />

            <View class="flex-1 gap-4">
              <Tabs
                value={activeTab}
                onValueChange={(v) => activeTab.set(v)}
                testID="main-tabs"
              >
                <TabsList>
                  <TabsTrigger testID="tab-workspace" value="workspace" label="v1.0 Workspace" />
                  <TabsTrigger testID="tab-components" value="components" label="Components" />
                  <TabsTrigger testID="tab-forms" value="forms" label="Forms" />
                  <TabsTrigger testID="tab-overlays" value="overlays" label="Overlays" />
                  <TabsTrigger testID="tab-v2" value="v2" label="Inputs &amp; Date" />
                </TabsList>

                {/* Tab: v1.0 Workspace */}
                <TabsContent value="workspace">
                  <View class="gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle text="DataTable (Search · Sort · Select · Paginate)" />
                        <CardDescription text="Production Shadcn DataTable built in pure reactive NSGo TSX." />
                      </CardHeader>
                      <CardContent>
                        <DataTable
                          testID="demo-datatable"
                          data={RELEASES}
                          searchKey="target"
                          searchPlaceholder="Filter targets (e.g. macOS, iOS)..."
                          pageSize={4}
                          selectable
                          columns={[
                            { key: "version", header: "Version", sortable: true },
                            { key: "target", header: "Target", sortable: true },
                            {
                              key: "status",
                              header: "Status",
                              sortable: true,
                              cell: (row) => (
                                <Badge
                                  variant={
                                    row.status === "Published"
                                      ? "success"
                                      : row.status === "Ready"
                                        ? "default"
                                        : "secondary"
                                  }
                                  label={row.status}
                                />
                              ),
                            },
                            { key: "size", header: "Size", align: "right" },
                          ]}
                        />
                      </CardContent>
                    </Card>

                    <View class="gap-4 md:flex-row">
                      {/* Validated Form */}
                      <Card class="md:flex-1">
                        <CardHeader>
                          <CardTitle text="Validated Form (createForm)" />
                          <CardDescription text="Zero-dep Signal form state + built-in validators." />
                        </CardHeader>
                        <CardContent class="gap-3">
                          <FormField
                            label="Teammate Name"
                            required
                            error={inviteForm.errors.name}
                          >
                            <Input
                              testID="form-name"
                              value={inviteForm.values.name}
                              invalid={() => Boolean(inviteForm.errors.name())}
                              onChange={(v) => inviteForm.values.name.set(v)}
                              placeholder="Alan"
                            />
                          </FormField>
                          <FormField
                            label="Work Email"
                            required
                            error={inviteForm.errors.email}
                          >
                            <Input
                              testID="form-email"
                              value={inviteForm.values.email}
                              invalid={() => Boolean(inviteForm.errors.email())}
                              onChange={(v) => inviteForm.values.email.set(v)}
                              placeholder="alan@example.com"
                            />
                          </FormField>
                        </CardContent>
                        <CardFooter class="justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            label="Reset"
                            onPress={() => inviteForm.reset()}
                          />
                          <Button
                            testID="form-submit-btn"
                            size="sm"
                            label="Validate &amp; Invite"
                            onPress={() => {
                              if (inviteForm.validate()) {
                                const data = inviteForm.snapshot();
                                toast({
                                  title: "Invitation sent",
                                  description: `Invited ${data.name} (${data.email})`,
                                  variant: "success",
                                });
                              }
                            }}
                          />
                        </CardFooter>
                      </Card>

                      {/* BarChart */}
                      <Card class="md:flex-1">
                        <CardHeader>
                          <CardTitle text="BarChart &amp; AspectRatio" />
                          <CardDescription text="Interactive theme-aware bars + responsive media box." />
                        </CardHeader>
                        <CardContent class="gap-4">
                          <BarChart testID="demo-chart" data={CHART_DATA} unit=" builds" />
                          <AspectRatio ratio={16 / 5} class="items-center justify-center bg-zinc-100 dark:bg-zinc-900">
                            <Text class="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                              AspectRatio 16:5 Preview Surface
                            </Text>
                          </AspectRatio>
                        </CardContent>
                      </Card>
                    </View>

                    {/* ResizableSplit + Carousel + ContextMenu */}
                    <ResizableSplit
                      testID="demo-resizable"
                      defaultRatio={50}
                      left={
                        <View class="gap-2">
                          <Text class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                            Resizable Left Pane (click center handle ⋮)
                          </Text>
                          <Carousel testID="demo-carousel" slides={carouselSlides} />
                        </View>
                      }
                      right={
                        <View class="gap-3">
                          <Text class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                            ContextMenu &amp; Mobile Drawer
                          </Text>
                          <ContextMenu
                            testID="demo-context"
                            title="Canvas Actions"
                            items={[
                              { id: "copy", label: "Copy TSX Source", shortcut: "⌘C", onSelect: () => toast({ title: "Copied TSX" }) },
                              { id: "diff", label: "Run nsgo-shadcn diff", onSelect: () => toast({ title: "All files up to date" }) },
                              { id: "sep", separator: true },
                              { id: "del", label: "Remove Component", destructive: true, onSelect: () => toast({ title: "Removed", variant: "destructive" }) },
                            ]}
                          >
                            <View class="items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6 dark:border-zinc-700 dark:bg-zinc-900/50">
                              <Text class="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                                Tap or Long-Press for ContextMenu
                              </Text>
                            </View>
                          </ContextMenu>
                          <Button
                            testID="open-drawer-btn"
                            variant="outline"
                            size="sm"
                            label="Open Bottom Drawer"
                            onPress={() => drawerOpen.set(true)}
                          />
                        </View>
                      }
                    />
                  </View>
                </TabsContent>

                {/* Tab: Core Components */}
                <TabsContent value="components">
                  <View class="gap-4 md:flex-row">
                    <Card class="md:flex-1">
                      <CardHeader>
                        <CardTitle text="Buttons &amp; Variants" />
                        <CardDescription text="Six shadcn/ui button variants with reactive press state." />
                      </CardHeader>
                      <CardContent class="gap-4">
                        <View class="flex-row flex-wrap gap-2">
                          <Button
                            testID="primary-btn"
                            label={() => `Primary (${pressCount()})`}
                            onPress={() => pressCount.update((n) => n + 1)}
                          />
                          <Button variant="secondary" label="Secondary" onPress={() => pressCount.update((n) => n + 1)} />
                          <Button variant="outline" label="Outline" onPress={() => pressCount.update((n) => n + 1)} />
                          <Button variant="ghost" label="Ghost" onPress={() => pressCount.update((n) => n + 1)} />
                          <Button variant="destructive" label="Destructive" onPress={() => alertOpen.set(true)} />
                          <Button variant="link" label="Link" onPress={() => toast({ title: "Link pressed" })} />
                        </View>
                        <Separator />
                        <View class="gap-2">
                          <View class="flex-row items-center justify-between">
                            <Text class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                              Build Progress
                            </Text>
                            <Text testID="progress-label" class="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                              {progressVal()}%
                            </Text>
                          </View>
                          <Progress testID="demo-progress" value={progressVal} />
                          <View class="flex-row gap-2 pt-1">
                            <Button
                              testID="progress-inc-btn"
                              size="sm"
                              variant="outline"
                              label="+15%"
                              onPress={() => progressVal.update((v) => Math.min(100, v + 15))}
                            />
                            <Button
                              size="sm"
                              variant="ghost"
                              label="Reset"
                              onPress={() => progressVal.set(25)}
                            />
                          </View>
                        </View>
                      </CardContent>
                    </Card>

                    <Card class="md:flex-1">
                      <CardHeader>
                        <CardTitle text="Alerts, Badges &amp; Skeleton" />
                        <CardDescription text="Feedback states and loading placeholders." />
                      </CardHeader>
                      <CardContent class="gap-3">
                        <Alert>
                          <AlertTitle text="Heads up!" />
                          <AlertDescription text="Copy any component into your app via nsgo-shadcn add." />
                        </Alert>
                        <Alert variant="destructive">
                          <AlertTitle variant="destructive" text="Open Code Ownership" />
                          <AlertDescription text="Run nsgo-shadcn diff and nsgo-shadcn update whenever you want." />
                        </Alert>
                        <View class="flex-row items-center gap-3 pt-1">
                          <Skeleton class="size-10 rounded-full" />
                          <View class="flex-1 gap-2">
                            <Skeleton class="h-3.5 w-3/4" />
                            <Skeleton class="h-3 w-1/2" />
                          </View>
                        </View>
                      </CardContent>
                    </Card>
                  </View>
                </TabsContent>

                {/* Tab: Forms & Controls */}
                <TabsContent value="forms">
                  <View class="gap-4 md:flex-row">
                    <Card class="md:flex-1">
                      <CardHeader>
                        <CardTitle text="Project Settings" />
                        <CardDescription text="Native Input, Textarea, Select, Switch, Checkbox and RadioGroup." />
                      </CardHeader>
                      <CardContent class="gap-4">
                        <View class="gap-1.5">
                          <Label text="Project Name" required />
                          <Input
                            testID="project-name-input"
                            value={projectName}
                            onChange={(v) => projectName.set(v)}
                            placeholder="Enter project name"
                          />
                        </View>

                        <View class="gap-1.5">
                          <Label text="Architecture" />
                          <Select
                            testID="framework-select"
                            value={framework}
                            onValueChange={(v) => framework.set(v)}
                            options={FRAMEWORKS}
                          />
                        </View>

                        <View class="gap-1.5">
                          <Label text="Description" />
                          <Textarea
                            testID="bio-textarea"
                            value={bio}
                            onChange={(v) => bio.set(v)}
                            placeholder="Describe your app..."
                          />
                        </View>
                      </CardContent>
                      <CardFooter class="justify-between">
                        <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                          Target: {projectName()} ({framework()})
                        </Text>
                        <Button
                          testID="save-settings-btn"
                          label="Save changes"
                          onPress={() =>
                            toast({
                              title: "Settings saved",
                              description: `${projectName()} configured for ${framework()}.`,
                              variant: "success",
                            })
                          }
                        />
                      </CardFooter>
                    </Card>

                    <Card class="md:flex-1">
                      <CardHeader>
                        <CardTitle text="Preferences &amp; Accordion" />
                        <CardDescription text="Reactive controls with spring animations." />
                      </CardHeader>
                      <CardContent class="gap-4">
                        <View class="flex-row items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                          <View class="gap-0.5">
                            <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                              Push Notifications
                            </Text>
                            <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                              Receive build &amp; release alerts.
                            </Text>
                          </View>
                          <Switch
                            testID="notif-switch"
                            checked={notifications}
                            onCheckedChange={(v) => notifications.set(v)}
                          />
                        </View>

                        <Checkbox
                          testID="terms-checkbox"
                          checked={acceptTerms}
                          onCheckedChange={(v) => acceptTerms.set(v)}
                          label="Ship zero-dependency TSX components"
                        />

                        <Separator />

                        <RadioGroup
                          testID="plan-radio"
                          value={deployPlan}
                          onValueChange={(v) => deployPlan.set(v)}
                        >
                          <RadioGroupItem
                            value="hobby"
                            label="Hobby"
                            description="Local macOS &amp; Web preview"
                          />
                          <RadioGroupItem
                            value="pro"
                            label="Pro"
                            description="macOS, iOS, Android, Windows &amp; Web"
                          />
                        </RadioGroup>

                        <Separator />

                        <Accordion defaultValue="faq-1" testID="demo-accordion">
                          <AccordionItem value="faq-1">
                            <AccordionTrigger testID="acc-1" title="Does it require Node.js at runtime?" />
                            <AccordionContent>
                              <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                                No. NSGo TSX compiles ahead of time with Go and runs in Goja with native platform views.
                              </Text>
                            </AccordionContent>
                          </AccordionItem>
                          <AccordionItem value="faq-2">
                            <AccordionTrigger testID="acc-2" title="How do I customize components?" />
                            <AccordionContent>
                              <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                                Run nsgo-shadcn add button card dialog to copy source files into your repo and edit freely.
                              </Text>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </CardContent>
                    </Card>
                  </View>
                </TabsContent>

                {/* Tab: Overlays & Data */}
                <TabsContent value="overlays">
                  <View class="gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle text="Overlays &amp; Feedback" />
                        <CardDescription text="Dialog, AlertDialog, Sheet, Drawer, Popover, DropdownMenu and Toaster." />
                      </CardHeader>
                      <CardContent class="flex-row flex-wrap gap-2">
                        <Button
                          testID="open-dialog-btn"
                          variant="outline"
                          label="Open Dialog"
                          onPress={() => dialogOpen.set(true)}
                        />
                        <Button
                          testID="open-alert-btn"
                          variant="destructive"
                          label="Open AlertDialog"
                          onPress={() => alertOpen.set(true)}
                        />
                        <Button
                          testID="open-sheet-btn"
                          variant="outline"
                          label="Open Sheet"
                          onPress={() => sheetOpen.set(true)}
                        />
                        <Button
                          testID="open-popover-btn"
                          variant="outline"
                          label="Open Popover"
                          onPress={() => popoverOpen.set(true)}
                        />
                        <DropdownMenu
                          testID="demo-dropdown"
                          label="Workspace Actions"
                          trigger={<Button variant="outline" label="Dropdown Menu ▾" />}
                          items={menuItems()}
                        />
                        <Button
                          testID="trigger-toast-btn"
                          label="Show Toast"
                          onPress={() =>
                            toast({
                              title: "Deployment ready",
                              description: "macOS arm64 and Web bundles built cleanly.",
                              variant: "success",
                            })
                          }
                        />
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle text="Recent Invoices" />
                        <CardDescription text="Clean shadcn Table layout across desktop and mobile." />
                      </CardHeader>
                      <CardContent>
                        <Table testID="invoices-table">
                          <TableHeader>
                            <TableRow>
                              <TableHead text="Invoice" />
                              <TableHead text="Status" />
                              <TableHead text="Method" />
                              <TableHead text="Amount" class="items-end" />
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <Each of={INVOICES} key={(row) => row.id}>
                              {(row) => (
                                <TableRow>
                                  <TableCell text={row().id} />
                                  <TableCell>
                                    <Badge
                                      variant={
                                        row().status === "Paid"
                                          ? "success"
                                          : row().status === "Unpaid"
                                            ? "destructive"
                                            : "secondary"
                                      }
                                      label={row().status}
                                    />
                                  </TableCell>
                                  <TableCell text={row().method} />
                                  <TableCell text={row().amount} class="items-end" />
                                </TableRow>
                              )}
                            </Each>
                          </TableBody>
                        </Table>
                        <TableCaption text="A list of your recent invoices." />
                      </CardContent>
                    </Card>
                  </View>
                </TabsContent>

                {/* Tab: Inputs & Date (v0.2.0) */}
                <TabsContent value="v2">
                  <View class="gap-4">
                    <Card>
                      <CardContent class="flex-row flex-wrap items-center justify-between gap-4 py-4">
                        <Breadcrumb testID="demo-breadcrumb">
                          <BreadcrumbItem>
                            <BreadcrumbLink label="Docs" onPress={() => toast({ title: "Navigated to Docs" })} />
                          </BreadcrumbItem>
                          <BreadcrumbSeparator />
                          <BreadcrumbItem>
                            <BreadcrumbLink label="Components" onPress={() => toast({ title: "Navigated to Components" })} />
                          </BreadcrumbItem>
                          <BreadcrumbSeparator />
                          <BreadcrumbItem>
                            <BreadcrumbPage label="v1.0.0" />
                          </BreadcrumbItem>
                        </Breadcrumb>

                        <View class="flex-row items-center gap-3">
                          <Text testID="page-indicator" class="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            Page {currentPage()} / 5
                          </Text>
                          <Pagination
                            testID="demo-pagination"
                            page={currentPage}
                            totalPages={5}
                            onPageChange={(p) => currentPage.set(p)}
                          />
                        </View>
                      </CardContent>
                    </Card>

                    <View class="gap-4 md:flex-row">
                      <Card class="md:flex-1">
                        <CardHeader>
                          <CardTitle text="Inputs, Combobox &amp; Toggles" />
                          <CardDescription text="Combobox, Slider, Toggle, ToggleGroup and InputOTP." />
                        </CardHeader>
                        <CardContent class="gap-4">
                          <View class="gap-1.5">
                            <Label text="Target Platform (Combobox)" />
                            <Combobox
                              testID="demo-combobox"
                              value={targetPlatform}
                              onValueChange={(v) => targetPlatform.set(v)}
                              options={TARGET_PLATFORMS}
                              searchPlaceholder="Filter platforms..."
                            />
                          </View>

                          <View class="gap-1.5">
                            <View class="flex-row items-center justify-between">
                              <Label text="Audio Volume (Slider)" />
                              <Text testID="slider-val" class="font-mono text-xs text-zinc-600 dark:text-zinc-300">
                                {volume()}%
                              </Text>
                            </View>
                            <Slider
                              testID="demo-slider"
                              value={volume}
                              onValueChange={(v) => volume.set(v)}
                            />
                          </View>

                          <View class="flex-row flex-wrap items-center gap-3">
                            <Toggle
                              testID="demo-toggle"
                              variant="outline"
                              pressed={boldOn}
                              onPressedChange={(v) => boldOn.set(v)}
                              label={boldOn() ? "Bold: ON" : "Bold: OFF"}
                            />
                            <ToggleGroup
                              testID="demo-toggle-group"
                              value={alignMode}
                              onValueChange={(v) => alignMode.set(v)}
                            >
                              <ToggleGroupItem testID="align-left" value="left" label="Left" />
                              <ToggleGroupItem testID="align-center" value="center" label="Center" />
                              <ToggleGroupItem testID="align-right" value="right" label="Right" />
                            </ToggleGroup>
                          </View>

                          <Separator />

                          <View class="gap-1.5">
                            <Label text="One-Time Passcode (InputOTP)" />
                            <InputOTP
                              testID="demo-otp"
                              value={otpCode}
                              onChange={(v) => otpCode.set(v)}
                            />
                          </View>
                        </CardContent>
                      </Card>

                      <Card class="md:flex-1">
                        <CardHeader>
                          <CardTitle text="Calendar, DatePicker &amp; Containers" />
                          <CardDescription text="Zero-dep Calendar, DatePicker, Collapsible, ScrollArea and Empty." />
                        </CardHeader>
                        <CardContent class="gap-4">
                          <View class="gap-1.5">
                            <Label text="Release Date (DatePicker)" />
                            <DatePicker
                              testID="demo-datepicker"
                              value={selectedDate}
                              onValueChange={(d) => selectedDate.set(d)}
                            />
                          </View>

                          <View class="items-center">
                            <Calendar
                              testID="demo-calendar"
                              value={selectedDate}
                              onValueChange={(d) => selectedDate.set(d)}
                            />
                          </View>

                          <Collapsible testID="demo-collapsible">
                            <CollapsibleTrigger testID="collapsible-btn">
                              <Button variant="outline" size="sm" label="Toggle v1.0.0 Changelog ▾" />
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <ScrollArea class="h-28 p-3">
                                <View class="gap-1.5">
                                  <Each of={CHANGELOG_ITEMS} key={(line) => line}>
                                    {(line) => (
                                      <Text class="text-xs text-zinc-600 dark:text-zinc-300">
                                        • {line()}
                                      </Text>
                                    )}
                                  </Each>
                                </View>
                              </ScrollArea>
                            </CollapsibleContent>
                          </Collapsible>

                          <Empty
                            testID="demo-empty"
                            icon="✦"
                            title="Ready for Production"
                            description="Run nsgo-shadcn diff or nsgo-shadcn update to stay in sync."
                          />
                        </CardContent>
                      </Card>
                    </View>
                  </View>
                </TabsContent>
              </Tabs>
            </View>
          </View>
        </View>
      </Scroll>

      {/* Dialogs, Drawer & Overlays */}
      <Dialog testID="demo-dialog" open={dialogOpen} onOpenChange={(v) => dialogOpen.set(v)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle text="Edit Profile" />
            <DialogDescription text="Make changes to your NSGo TSX workspace profile here." />
          </DialogHeader>
          <View class="gap-2">
            <Label text="Workspace Name" />
            <Input value={projectName} onChange={(v) => projectName.set(v)} />
          </View>
          <DialogFooter>
            <Button variant="outline" label="Cancel" onPress={() => dialogOpen.set(false)} />
            <Button
              testID="dialog-save-btn"
              label="Save"
              onPress={() => {
                dialogOpen.set(false);
                toast({ title: "Profile updated", variant: "success" });
              }}
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        testID="demo-alert-dialog"
        open={alertOpen}
        onOpenChange={(v) => alertOpen.set(v)}
        title="Are you absolutely sure?"
        description="This action cannot be undone. It will permanently reset the local demo state."
        confirmText="Reset State"
        destructive
        onConfirm={() => {
          pressCount.set(0);
          progressVal.set(50);
          toast({ title: "Demo state reset", variant: "destructive" });
        }}
      />

      <Sheet testID="demo-sheet" open={sheetOpen} onOpenChange={(v) => sheetOpen.set(v)} side="right">
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle text="Component Inspector" />
            <SheetDescription text="Copy any of the 50 components into your NSGo TSX app." />
          </SheetHeader>
          <View class="flex-1 gap-3">
            <Text class="font-mono text-xs text-zinc-600 dark:text-zinc-300">
              nsgo-shadcn init{"\n"}nsgo-shadcn add --all{"\n"}nsgo-shadcn diff{"\n"}nsgo-shadcn update
            </Text>
            <Separator />
            <Text class="text-xs text-zinc-500 dark:text-zinc-400">
              Current theme preset: {activeThemePreset()}
            </Text>
          </View>
          <SheetFooter>
            <Button variant="outline" label="Close" onPress={() => sheetOpen.set(false)} />
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Drawer testID="demo-drawer" open={drawerOpen} onOpenChange={(v) => drawerOpen.set(v)}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle text="Mobile-First Drawer" />
            <DrawerDescription text="Swipe down, press Esc, or tap the dimmed backdrop to close." />
          </DrawerHeader>
          <Text class="text-xs text-zinc-600 dark:text-zinc-300">
            Built with automatic safe-area bottom insets for iOS &amp; Android alongside macOS desktop support.
          </Text>
          <DrawerFooter>
            <Button variant="outline" label="Close" onPress={() => drawerOpen.set(false)} />
            <Button
              label="Confirm"
              onPress={() => {
                drawerOpen.set(false);
                toast({ title: "Drawer confirmed", variant: "success" });
              }}
            />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Popover
        testID="demo-popover"
        open={popoverOpen}
        onOpenChange={(v) => popoverOpen.set(v)}
        title="Quick Dimensions"
      >
        <Text class="text-xs text-zinc-500 dark:text-zinc-400">
          Set the default window density and radius for your NSGo TSX app.
        </Text>
        <Button size="sm" label="Done" onPress={() => popoverOpen.set(false)} />
      </Popover>

      <CommandDialog
        testID="demo-command"
        open={commandOpen}
        onOpenChange={(v) => commandOpen.set(v)}
        items={commandItems}
      />

      <Toaster />
    </View>
  );
}

mount(App);
