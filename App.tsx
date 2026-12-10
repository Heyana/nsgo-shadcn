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
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CommandDialog,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Kbd,
  Label,
  Popover,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Skeleton,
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
  Tooltip,
} from "./ui";

const THEME_LIST: ThemePresetId[] = ["zinc", "slate", "blue", "emerald", "rose"];

const FRAMEWORKS = [
  { value: "nsgo-tsx", label: "NSGo TSX", description: "Native views + Tailwind CSS 4" },
  { value: "nsgo-go", label: "NSGo Go", description: "Pure Go reactive UI" },
  { value: "mixed", label: "Mixed Go + TSX", description: "Go services + TSX interface" },
];

const INVOICES = [
  { id: "INV-001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { id: "INV-002", status: "Pending", method: "Bank Transfer", amount: "$150.00" },
  { id: "INV-003", status: "Paid", method: "Apple Pay", amount: "$350.00" },
  { id: "INV-004", status: "Unpaid", method: "Wire", amount: "$450.00" },
];

function App() {
  const isDark = () => colorScheme() === "dark";
  const insets = safeAreaInsets();

  // Interactive demo state
  const pressCount = signal(0);
  const projectName = signal("nsgo-shadcn");
  const bio = signal("Composable, zero-dependency shadcn/ui components for NSGo TSX.");
  const notifications = signal(true);
  const acceptTerms = signal(true);
  const deployPlan = signal("pro");
  const framework = signal("nsgo-tsx");
  const progressVal = signal(68);

  // Overlays state
  const dialogOpen = signal(false);
  const alertOpen = signal(false);
  const sheetOpen = signal(false);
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
    {
      id: "bump-progress",
      group: "Actions",
      label: "Advance Progress +10%",
      onSelect: () => progressVal.update((v) => (v >= 100 ? 20 : Math.min(100, v + 10))),
    },
  ];

  return (
    <View class="relative flex-1 bg-zinc-50 dark:bg-zinc-950">
      <Scroll class="flex-1">
        <View
          class="mx-auto w-full max-w-5xl gap-6 p-6"
          style={{ paddingTop: 24 + insets().top, paddingBottom: 48 + insets().bottom }}
        >
          {/* Header */}
          <View class="flex-row flex-wrap items-center justify-between gap-4">
            <View class="gap-1">
              <View class="flex-row items-center gap-2">
                <Badge label="v0.1.0" />
                <Badge variant="outline" label="NSGo TSX" />
                <Badge variant="success" label="26 Components" />
              </View>
              <Text class="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                nsgo-shadcn
              </Text>
              <Text class="text-sm text-zinc-500 dark:text-zinc-400">
                Composable, zero-dependency shadcn/ui components built on NSGo TSX &amp; Tailwind CSS 4.
              </Text>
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
          <Card>
            <CardContent class="flex-row flex-wrap items-center justify-between gap-3 py-3.5">
              <View class="flex-row items-center gap-2">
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
                <Avatar size="sm">
                  <AvatarFallback text="NS" />
                </Avatar>
                <Tooltip content="Zero Node runtime dependencies">
                  <Badge variant="secondary" label="Goja Ready" />
                </Tooltip>
              </View>
            </CardContent>
          </Card>

          {/* Main Tabbed Showcase */}
          <Tabs defaultValue="components" testID="main-tabs">
            <TabsList>
              <TabsTrigger testID="tab-components" value="components" label="Components" />
              <TabsTrigger testID="tab-forms" value="forms" label="Forms &amp; Controls" />
              <TabsTrigger testID="tab-overlays" value="overlays" label="Overlays &amp; Data" />
            </TabsList>

            {/* Tab 1: Core Components */}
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
                      <AlertTitle variant="destructive" text="Breaking API Notice" />
                      <AlertDescription text="NSGo TSX is evolving fast — components stay local so you stay in control." />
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

            {/* Tab 2: Forms & Controls */}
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

            {/* Tab 3: Overlays & Data */}
            <TabsContent value="overlays">
              <View class="gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle text="Overlays &amp; Feedback" />
                    <CardDescription text="Dialog, AlertDialog, Sheet, Popover, Command Palette and Toaster." />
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
          </Tabs>
        </View>
      </Scroll>

      {/* Dialogs & Overlays */}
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
            <SheetDescription text="Copy any component directly into your NSGo TSX app." />
          </SheetHeader>
          <View class="flex-1 gap-3">
            <Text class="font-mono text-xs text-zinc-600 dark:text-zinc-300">
              nsgo-shadcn init{"\n"}nsgo-shadcn add button card dialog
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
