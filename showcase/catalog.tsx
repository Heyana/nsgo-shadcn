import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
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
  modal,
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
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  Bubble,
  BubbleContent,
  BubbleGroup,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  DirectionProvider,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Marker,
  MarkerContent,
  MarkerIcon,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
  NativeSelect,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Spinner,
  validators,
} from "../ui";

export interface ComponentDemo {
  id: string;
  name: string;
  category: string;
  description: string;
  usage: string;
  render: () => JSX.Element;
}

export const CATEGORIES = [
  "Actions",
  "Forms",
  "Date",
  "Display",
  "Data",
  "Feedback",
  "Overlays",
  "Navigation",
  "Layout",
  "Chat",
] as const;

export function createDemos(onOpenCommand: () => void): ComponentDemo[] {
  // Shared demo signals
  const btnCount = signal(0);
  const toggleBold = signal(true);
  const toggleAlign = signal<string | string[]>("center");
  const inputVal = signal("");
  const textareaVal = signal("");
  const switchOn = signal(true);
  const checkOn = signal(true);
  const radioPlan = signal("pro");
  const selectVal = signal("nsgo-tsx");
  const comboVal = signal("macos");
  const sliderVal = signal(60);
  const otpVal = signal("4821");
  const calDate = signal("2026-12-10");
  const progVal = signal(64);
  const pageNum = signal(2);
  const dlgOpen = signal(false);
  const alertDlgOpen = signal(false);
  const sheetOpen = signal(false);
  const drawerOpen = signal(false);
  const popOpen = signal(false);
  const showStatus = signal(true);
  const miniSidebarTab = signal("inbox");
  const miniSidebarCollapsed = signal(false);

  const demoForm = createForm(
    { name: "", email: "" },
    {
      name: [validators.required("Name is required."), validators.minLength(2)],
      email: [validators.required("Email is required."), validators.email()],
    },
  );

  return [
    // ================= ACTIONS =================
    {
      id: "button",
      name: "Button",
      category: "Actions",
      description: "Displays a button or a component that looks like a button.",
      usage: `import { Button } from "./ui";

<Button label="Button" onPress={() => {}} />
<Button variant="secondary" label="Secondary" />
<Button variant="outline" label="Outline" />
<Button variant="destructive" label="Destructive" />
<Button variant="ghost" label="Ghost" />
<Button variant="link" label="Link" />`,
      render: () => (
        <View class="w-full max-w-lg gap-6">
          <View class="flex-row flex-wrap items-center justify-center gap-3">
            <Button
              testID="demo-button-primary"
              label={() => (btnCount() > 0 ? `Primary (${btnCount()})` : "Button")}
              onPress={() => btnCount.update((n) => n + 1)}
            />
            <Button variant="secondary" label="Secondary" onPress={() => toast({ title: "Secondary clicked" })} />
            <Button variant="outline" label="Outline" onPress={() => toast({ title: "Outline clicked" })} />
            <Button variant="ghost" label="Ghost" onPress={() => toast({ title: "Ghost clicked" })} />
            <Button variant="destructive" label="Destructive" onPress={() => toast({ title: "Destructive action", variant: "destructive" })} />
            <Button variant="link" label="Link" onPress={() => toast({ title: "Link opened" })} />
          </View>
          <Separator />
          <View class="flex-row flex-wrap items-center justify-center gap-3">
            <Button size="sm" variant="outline" label="Small" />
            <Button size="default" variant="outline" label="Default" />
            <Button size="lg" variant="outline" label="Large" />
            <Button size="icon" variant="outline">
              <Icon name="plus" size={14} />
            </Button>
            <Button loading label="Please wait" />
            <Button disabled label="Disabled" />
          </View>
        </View>
      ),
    },
    {
      id: "toggle",
      name: "Toggle",
      category: "Actions",
      description: "A two-state button that can be either on or off.",
      usage: `import { Toggle } from "./ui";

<Toggle variant="outline" pressed={bold} onPressedChange={bold.set} label="Bold" />`,
      render: () => (
        <View class="flex-row items-center gap-3">
          <Toggle
            testID="demo-toggle"
            variant="outline"
            pressed={toggleBold}
            onPressedChange={(v) => toggleBold.set(v)}
            label={() => (toggleBold() ? "B  Bold" : "B  Normal")}
          />
          <Toggle
            variant="default"
            pressed={() => !toggleBold()}
            onPressedChange={(v) => toggleBold.set(!v)}
            label="Italic"
          />
        </View>
      ),
    },
    {
      id: "toggle-group",
      name: "Toggle Group",
      category: "Actions",
      description: "A set of two-state buttons that can be toggled on or off.",
      usage: `import { ToggleGroup, ToggleGroupItem } from "./ui";

<ToggleGroup value={align} onValueChange={align.set}>
  <ToggleGroupItem value="left" label="Left" />
  <ToggleGroupItem value="center" label="Center" />
  <ToggleGroupItem value="right" label="Right" />
</ToggleGroup>`,
      render: () => (
        <ToggleGroup
          testID="demo-toggle-group"
          value={toggleAlign}
          onValueChange={(v) => toggleAlign.set(v)}
        >
          <ToggleGroupItem value="left" label="Left" />
          <ToggleGroupItem value="center" label="Center" />
          <ToggleGroupItem value="right" label="Right" />
        </ToggleGroup>
      ),
    },

    // ================= FORMS =================
    {
      id: "input",
      name: "Input",
      category: "Forms",
      description: "Displays a native form input field with focus styling.",
      usage: `import { Input } from "./ui";

<Input value={email} onChange={email.set} placeholder="Email" />`,
      render: () => (
        <View class="w-full max-w-xs gap-3">
          <Input
            testID="demo-input"
            value={inputVal}
            onChange={(v) => inputVal.set(v)}
            placeholder="Email address"
          />
          <Input disabled placeholder="Disabled input" />
        </View>
      ),
    },
    {
      id: "textarea",
      name: "Textarea",
      category: "Forms",
      description: "Displays a multiline form textarea backed by native input.",
      usage: `import { Textarea } from "./ui";

<Textarea value={bio} onChange={bio.set} placeholder="Type your message here." />`,
      render: () => (
        <View class="w-full max-w-sm">
          <Textarea
            value={textareaVal}
            onChange={(v) => textareaVal.set(v)}
            placeholder="Type your message here."
          />
        </View>
      ),
    },
    {
      id: "label",
      name: "Label",
      category: "Forms",
      description: "Renders an accessible label associated with form controls.",
      usage: `import { Label } from "./ui";

<Label text="Email address" required />`,
      render: () => (
        <View class="w-full max-w-xs gap-2">
          <Label text="Your email address" required />
          <Input placeholder="name@example.com" />
        </View>
      ),
    },
    {
      id: "checkbox",
      name: "Checkbox",
      category: "Forms",
      description: "A control that allows the user to toggle between checked and not checked.",
      usage: `import { Checkbox } from "./ui";

<Checkbox checked={accepted} onCheckedChange={accepted.set} label="Accept terms" />`,
      render: () => (
        <View class="gap-3">
          <Checkbox
            testID="demo-checkbox"
            checked={checkOn}
            onCheckedChange={(v) => checkOn.set(v)}
            label="Accept terms and conditions"
          />
          <Checkbox checked={false} disabled label="Disabled option" />
        </View>
      ),
    },
    {
      id: "switch",
      name: "Switch",
      category: "Forms",
      description: "A control that allows the user to toggle between checked and not checked.",
      usage: `import { Switch } from "./ui";

<Switch checked={enabled} onCheckedChange={enabled.set} />`,
      render: () => (
        <View class="flex-row items-center gap-3">
          <Switch
            testID="demo-switch"
            checked={switchOn}
            onCheckedChange={(v) => switchOn.set(v)}
          />
          <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {() => `Airplane Mode (${switchOn() ? "On" : "Off"})`}
          </Text>
        </View>
      ),
    },
    {
      id: "radio-group",
      name: "Radio Group",
      category: "Forms",
      description: "A set of checkable buttons where no more than one can be checked at a time.",
      usage: `import { RadioGroup, RadioGroupItem } from "./ui";

<RadioGroup value={plan} onValueChange={plan.set}>
  <RadioGroupItem value="default" label="Default" />
  <RadioGroupItem value="comfortable" label="Comfortable" />
  <RadioGroupItem value="compact" label="Compact" />
</RadioGroup>`,
      render: () => (
        <RadioGroup value={radioPlan} onValueChange={(v) => radioPlan.set(v)}>
          <RadioGroupItem value="starter" label="Starter" description="For personal side projects" />
          <RadioGroupItem value="pro" label="Pro" description="For cross-platform product teams" />
          <RadioGroupItem value="enterprise" label="Enterprise" description="Dedicated SLA & custom registries" />
        </RadioGroup>
      ),
    },
    {
      id: "select",
      name: "Select",
      category: "Forms",
      description: "Displays a list of options for the user to pick from.",
      usage: `import { Select } from "./ui";

<Select value={fw} onValueChange={fw.set} options={options} />`,
      render: () => (
        <View class="w-64">
          <Select
            testID="demo-select"
            value={selectVal}
            onValueChange={(v) => selectVal.set(v)}
            options={[
              { value: "nsgo-tsx", label: "NSGo TSX", description: "Native views + Tailwind CSS 4" },
              { value: "nsgo-go", label: "NSGo Go", description: "Pure Go reactive UI" },
              { value: "mixed", label: "Mixed Go + TSX", description: "Go services + TSX interface" },
            ]}
          />
        </View>
      ),
    },
    {
      id: "combobox",
      name: "Combobox",
      category: "Forms",
      description: "Autocomplete input and command palette with a list of filterable suggestions.",
      usage: `import { Combobox } from "./ui";

<Combobox value={target} onValueChange={target.set} options={targets} />`,
      render: () => (
        <View class="w-64">
          <Combobox
            testID="demo-combobox"
            value={comboVal}
            onValueChange={(v) => comboVal.set(v)}
            searchPlaceholder="Search target..."
            options={[
              { value: "macos", label: "macOS (AppKit)", description: "Apple Silicon desktop" },
              { value: "ios", label: "iOS (UIKit)", description: "iPhone & iPad" },
              { value: "android", label: "Android (View)", description: "Native Android APK" },
              { value: "windows", label: "Windows (Direct2D)", description: "Windows desktop" },
              { value: "web", label: "Web (WASM)", description: "Browser bundle" },
            ]}
          />
        </View>
      ),
    },
    {
      id: "slider",
      name: "Slider",
      category: "Forms",
      description: "An input where the user selects a value from within a given range.",
      usage: `import { Slider } from "./ui";

<Slider value={volume} onValueChange={volume.set} />`,
      render: () => (
        <View class="w-full max-w-xs gap-2">
          <View class="flex-row items-center justify-between">
            <Text class="text-xs text-zinc-500">Volume</Text>
            <Text class="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
              {() => `${sliderVal()}%`}
            </Text>
          </View>
          <Slider
            testID="demo-slider"
            value={sliderVal}
            onValueChange={(v) => sliderVal.set(v)}
          />
        </View>
      ),
    },
    {
      id: "input-otp",
      name: "Input OTP",
      category: "Forms",
      description: "Accessible one-time password component with segmented slots.",
      usage: `import { InputOTP } from "./ui";

<InputOTP value={code} onChange={code.set} length={6} />`,
      render: () => (
        <InputOTP value={otpVal} onChange={(v) => otpVal.set(v)} />
      ),
    },
    {
      id: "form",
      name: "Form",
      category: "Forms",
      description: "Zero-dependency signal form state and field validation helpers.",
      usage: `import { createForm, FormField, Input, validators } from "./ui";

const form = createForm(
  { name: "", email: "" },
  { name: [validators.required()], email: [validators.email()] }
);`,
      render: () => (
        <Card class="w-full max-w-sm">
          <CardHeader>
            <CardTitle text="Create account" />
            <CardDescription text="Submit empty fields to see live validation." />
          </CardHeader>
          <CardContent class="gap-3">
            <FormField label="Name" required error={demoForm.errors.name}>
              <Input
                testID="form-name"
                value={demoForm.values.name}
                invalid={() => Boolean(demoForm.errors.name())}
                onChange={(v) => demoForm.values.name.set(v)}
                placeholder="Alan"
              />
            </FormField>
            <FormField label="Email" required error={demoForm.errors.email}>
              <Input
                testID="form-email"
                value={demoForm.values.email}
                invalid={() => Boolean(demoForm.errors.email())}
                onChange={(v) => demoForm.values.email.set(v)}
                placeholder="alan@nsgo.dev"
              />
            </FormField>
          </CardContent>
          <CardFooter class="justify-end">
            <Button variant="outline" size="sm" label="Reset" onPress={() => demoForm.reset()} />
            <Button
              testID="form-submit-btn"
              size="sm"
              label="Submit"
              onPress={() => {
                if (demoForm.validate()) {
                  toast({ title: "Form valid", description: demoForm.snapshot().email, variant: "success" });
                }
              }}
            />
          </CardFooter>
        </Card>
      ),
    },

    // ================= DATE =================
    {
      id: "calendar",
      name: "Calendar",
      category: "Date",
      description: "A date field component that allows users to enter and edit dates.",
      usage: `import { Calendar } from "./ui";

<Calendar value={date} onValueChange={date.set} />`,
      render: () => (
        <View class="items-center gap-3">
          <Calendar
            testID="demo-calendar"
            value={calDate}
            onValueChange={(d) => calDate.set(d)}
          />
          <Text class="font-mono text-xs text-zinc-500">{() => `Selected: ${calDate()}`}</Text>
        </View>
      ),
    },
    {
      id: "date-picker",
      name: "Date Picker",
      category: "Date",
      description: "A date picker component built from a trigger and a floating Calendar.",
      usage: `import { DatePicker } from "./ui";

<DatePicker value={date} onValueChange={date.set} />`,
      render: () => (
        <View class="w-64">
          <DatePicker value={calDate} onValueChange={(d) => calDate.set(d)} />
        </View>
      ),
    },

    // ================= DISPLAY =================
    {
      id: "badge",
      name: "Badge",
      category: "Display",
      description: "Displays a badge or a component that looks like a badge.",
      usage: `import { Badge } from "./ui";

<Badge label="Default" />
<Badge variant="secondary" label="Secondary" />
<Badge variant="outline" label="Outline" />
<Badge variant="destructive" label="Destructive" />
<Badge variant="success" label="Verified" />`,
      render: () => (
        <View class="flex-row flex-wrap items-center gap-2.5">
          <Badge label="Badge" />
          <Badge variant="secondary" label="Secondary" />
          <Badge variant="outline" label="Outline" />
          <Badge variant="destructive" label="Destructive" />
          <Badge variant="success" label="Verified" />
        </View>
      ),
    },
    {
      id: "card",
      name: "Card",
      category: "Display",
      description: "Displays a card with header, content, and footer.",
      usage: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./ui";`,
      render: () => (
        <Card class="w-full max-w-sm">
          <CardHeader>
            <CardTitle text="Create project" />
            <CardDescription text="Deploy your new NSGo TSX app in one click." />
          </CardHeader>
          <CardContent class="gap-3">
            <View class="gap-1.5">
              <Label text="Name" />
              <Input placeholder="Name of your project" />
            </View>
          </CardContent>
          <CardFooter class="justify-between">
            <Button variant="outline" label="Cancel" onPress={() => toast({ title: "Cancelled" })} />
            <Button label="Deploy" onPress={() => toast({ title: "Deployed", variant: "success" })} />
          </CardFooter>
        </Card>
      ),
    },
    {
      id: "avatar",
      name: "Avatar",
      category: "Display",
      description: "An image element with a fallback for representing the user.",
      usage: `import { Avatar, AvatarFallback } from "./ui";

<Avatar><AvatarFallback text="CN" /></Avatar>`,
      render: () => (
        <View class="flex-row items-center gap-4">
          <Avatar size="sm"><AvatarFallback text="SM" /></Avatar>
          <Avatar size="default"><AvatarFallback text="NS" /></Avatar>
          <Avatar size="lg"><AvatarFallback text="UI" /></Avatar>
        </View>
      ),
    },
    {
      id: "kbd",
      name: "Kbd",
      category: "Display",
      description: "Displays textual user input from a keyboard shortcut.",
      usage: `import { Kbd } from "./ui";

<Kbd keys="⌘K" />`,
      render: () => (
        <View class="flex-row items-center gap-2">
          <Kbd keys="⌘" />
          <Kbd keys="K" />
          <Text class="text-xs text-zinc-400">or</Text>
          <Kbd keys="⇧⌘P" />
        </View>
      ),
    },
    {
      id: "aspect-ratio",
      name: "Aspect Ratio",
      category: "Display",
      description: "Displays content within a desired ratio.",
      usage: `import { AspectRatio } from "./ui";

<AspectRatio ratio={16 / 9}>...</AspectRatio>`,
      render: () => (
        <View class="w-full max-w-sm">
          <AspectRatio ratio={16 / 9} class="items-center justify-center border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
            <Text class="font-mono text-xs text-zinc-500">16 : 9</Text>
          </AspectRatio>
        </View>
      ),
    },
    {
      id: "carousel",
      name: "Carousel",
      category: "Display",
      description: "A carousel with motion and slide indicators.",
      usage: `import { Carousel } from "./ui";

<Carousel slides={slides} />`,
      render: () => (
        <View class="w-full max-w-md">
          <Carousel
            testID="demo-carousel"
            slides={[
              {
                id: "1",
                render: () => (
                  <View class="items-center py-6">
                    <Text class="text-2xl font-bold text-zinc-900 dark:text-zinc-50">1</Text>
                    <Text class="text-xs text-zinc-500">First slide</Text>
                  </View>
                ),
              },
              {
                id: "2",
                render: () => (
                  <View class="items-center py-6">
                    <Text class="text-2xl font-bold text-zinc-900 dark:text-zinc-50">2</Text>
                    <Text class="text-xs text-zinc-500">Second slide</Text>
                  </View>
                ),
              },
              {
                id: "3",
                render: () => (
                  <View class="items-center py-6">
                    <Text class="text-2xl font-bold text-zinc-900 dark:text-zinc-50">3</Text>
                    <Text class="text-xs text-zinc-500">Third slide</Text>
                  </View>
                ),
              },
            ]}
          />
        </View>
      ),
    },

    // ================= DATA =================
    {
      id: "table",
      name: "Table",
      category: "Data",
      description: "A responsive table component.",
      usage: `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "./ui";`,
      render: () => (
        <View class="w-full max-w-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead text="Invoice" />
                <TableHead text="Status" />
                <TableHead text="Method" />
                <TableHead text="Amount" class="items-end" />
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell text="INV001" />
                <TableCell><Badge variant="success" label="Paid" /></TableCell>
                <TableCell text="Credit Card" />
                <TableCell text="$250.00" class="items-end" />
              </TableRow>
              <TableRow>
                <TableCell text="INV002" />
                <TableCell><Badge variant="secondary" label="Pending" /></TableCell>
                <TableCell text="PayPal" />
                <TableCell text="$150.00" class="items-end" />
              </TableRow>
              <TableRow>
                <TableCell text="INV003" />
                <TableCell><Badge variant="destructive" label="Unpaid" /></TableCell>
                <TableCell text="Bank Transfer" />
                <TableCell text="$350.00" class="items-end" />
              </TableRow>
            </TableBody>
          </Table>
          <TableCaption text="A list of your recent invoices." />
        </View>
      ),
    },
    {
      id: "data-table",
      name: "Data Table",
      category: "Data",
      description: "Powerful table with live search, sorting, row selection and pagination.",
      usage: `import { DataTable } from "./ui";

<DataTable data={rows} columns={columns} searchKey="target" selectable />`,
      render: () => (
        <View class="w-full">
          <DataTable
            testID="demo-datatable"
            searchKey="target"
            searchPlaceholder="Filter targets..."
            pageSize={4}
            selectable
            data={[
              { id: "r1", version: "v1.0.0", target: "macOS arm64", status: "Published", size: "8.9 MB" },
              { id: "r2", version: "v1.0.0", target: "Web WASM", status: "Published", size: "31.0 MB" },
              { id: "r3", version: "v1.0.0", target: "iOS arm64", status: "Ready", size: "11.4 MB" },
              { id: "r4", version: "v1.0.0", target: "Android APK", status: "Ready", size: "14.2 MB" },
              { id: "r5", version: "v0.2.0", target: "macOS arm64", status: "Archived", size: "8.8 MB" },
            ]}
            columns={[
              { key: "version", header: "Version", sortable: true },
              { key: "target", header: "Target", sortable: true },
              {
                key: "status",
                header: "Status",
                sortable: true,
                cell: (row) => (
                  <Badge
                    variant={row.status === "Published" ? "success" : row.status === "Ready" ? "default" : "secondary"}
                    label={row.status}
                  />
                ),
              },
              { key: "size", header: "Size", align: "right" },
            ]}
          />
        </View>
      ),
    },
    {
      id: "chart",
      name: "Chart",
      category: "Data",
      description: "Theme-aware interactive BarChart rendered with pure NSGo views.",
      usage: `import { BarChart } from "./ui";

<BarChart data={data} unit=" installs" />`,
      render: () => (
        <View class="w-full max-w-md">
          <BarChart
            testID="demo-chart"
            unit=" builds"
            data={[
              { label: "Jan", value: 42 },
              { label: "Feb", value: 68 },
              { label: "Mar", value: 54 },
              { label: "Apr", value: 91 },
              { label: "May", value: 78 },
              { label: "Jun", value: 96 },
            ]}
          />
        </View>
      ),
    },

    // ================= FEEDBACK =================
    {
      id: "alert",
      name: "Alert",
      category: "Feedback",
      description: "Displays a callout for user attention.",
      usage: `import { Alert, AlertTitle, AlertDescription } from "./ui";

<Alert>
  <AlertTitle text="Heads up!" />
  <AlertDescription text="You can add components using the CLI." />
</Alert>`,
      render: () => (
        <View class="w-full max-w-md gap-3">
          <Alert>
            <AlertTitle text="Heads up!" />
            <AlertDescription text="You can add components to your app using nsgo-shadcn add." />
          </Alert>
          <Alert variant="destructive">
            <AlertTitle variant="destructive" text="Error" />
            <AlertDescription text="Your session has expired. Please log in again." />
          </Alert>
        </View>
      ),
    },
    {
      id: "toast",
      name: "Toast",
      category: "Feedback",
      description: "A succinct message that is displayed temporarily.",
      usage: `import { toast, Toaster } from "./ui";

toast({ title: "Scheduled: Catch up", description: "Friday, Dec 10 at 2:00 PM" });`,
      render: () => (
        <View class="flex-row flex-wrap gap-2">
          <Button
            variant="outline"
            label="Default Toast"
            onPress={() => toast({ title: "Event has been created", description: "Thursday, Dec 10 at 2:30 PM" })}
          />
          <Button
            label="Success Toast"
            onPress={() => toast({ title: "Saved successfully", variant: "success" })}
          />
          <Button
            variant="destructive"
            label="Error Toast"
            onPress={() => toast({ title: "Something went wrong", variant: "destructive" })}
          />
        </View>
      ),
    },
    {
      id: "progress",
      name: "Progress",
      category: "Feedback",
      description: "Displays an indicator showing the completion progress of a task.",
      usage: `import { Progress } from "./ui";

<Progress value={progress} />`,
      render: () => (
        <View class="w-full max-w-sm gap-3">
          <Progress value={progVal} />
          <View class="flex-row items-center justify-between">
            <Text class="font-mono text-xs text-zinc-500">{() => `${progVal()}%`}</Text>
            <View class="flex-row gap-2">
              <Button size="sm" variant="outline" label="+15%" onPress={() => progVal.update((v) => Math.min(100, v + 15))} />
              <Button size="sm" variant="ghost" label="Reset" onPress={() => progVal.set(33)} />
            </View>
          </View>
        </View>
      ),
    },
    {
      id: "skeleton",
      name: "Skeleton",
      category: "Feedback",
      description: "Use to show a placeholder while content is loading.",
      usage: `import { Skeleton } from "./ui";

<Skeleton class="size-12 rounded-full" />`,
      render: () => (
        <View class="flex-row items-center gap-4">
          <Skeleton class="size-12 rounded-full" />
          <View class="gap-2">
            <Skeleton class="h-4 w-56" />
            <Skeleton class="h-4 w-40" />
          </View>
        </View>
      ),
    },
    {
      id: "empty",
      name: "Empty",
      category: "Feedback",
      description: "Displays a clean empty state when no data is available.",
      usage: `import { Empty } from "./ui";

<Empty title="No Projects Yet" description="Create your first project to get started." />`,
      render: () => (
        <View class="w-full max-w-sm">
          <Empty
            icon="sparkles"
            title="No Projects Yet"
            description="You haven't created any projects yet. Get started by creating your first project."
          >
            <Button size="sm" label="Create Project" onPress={() => toast({ title: "Project created", variant: "success" })} />
          </Empty>
        </View>
      ),
    },

    // ================= OVERLAYS =================
    {
      id: "dialog",
      name: "Dialog",
      category: "Overlays",
      description: "A window overlaid on either the primary window or another dialog window.",
      usage: `import { Dialog, DialogContent, DialogHeader, DialogTitle, modal, ModalHost } from "./ui";

// Imperative global modal anywhere:
modal.open({ title: "Quick Confirm", description: "Opened from anywhere." });`,
      render: () => (
        <View class="flex-row items-center gap-3">
          <Button testID="demo-dialog-open" variant="outline" label="Edit Profile" onPress={() => dlgOpen.set(true)} />
          <Button
            testID="demo-global-modal-open"
            label="Global Modal"
            onPress={() =>
              modal.open({
                title: "Global Imperative Modal",
                description: "Triggered via modal.open(...) through the root ModalHost with spring motion.",
                render: (close) => (
                  <DialogFooter>
                    <Button testID="demo-global-modal-cancel" variant="outline" label="Cancel" onPress={close} />
                    <Button
                      testID="demo-global-modal-confirm"
                      label="Confirm"
                      onPress={() => {
                        close();
                        toast({ title: "Global modal confirmed", variant: "success" });
                      }}
                    />
                  </DialogFooter>
                ),
              })
            }
          />
          <Dialog testID="demo-dialog" open={dlgOpen} onOpenChange={(v) => dlgOpen.set(v)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle text="Edit profile" />
                <DialogDescription text="Make changes to your profile here. Click save when you're done." />
              </DialogHeader>
              <View class="gap-3">
                <View class="gap-1"><Label text="Name" /><Input placeholder="Pedro Duarte" /></View>
                <View class="gap-1"><Label text="Username" /><Input placeholder="@peduarte" /></View>
              </View>
              <DialogFooter>
                <Button variant="outline" label="Cancel" onPress={() => dlgOpen.set(false)} />
                <Button label="Save changes" onPress={() => { dlgOpen.set(false); toast({ title: "Profile saved", variant: "success" }); }} />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </View>
      ),
    },
    {
      id: "alert-dialog",
      name: "Alert Dialog",
      category: "Overlays",
      description: "A modal dialog that interrupts the user with important content and expects a response.",
      usage: `import { AlertDialog } from "./ui";`,
      render: () => (
        <View>
          <Button variant="outline" label="Show Dialog" onPress={() => alertDlgOpen.set(true)} />
          <AlertDialog
            open={alertDlgOpen}
            onOpenChange={(v) => alertDlgOpen.set(v)}
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete your account."
            confirmText="Continue"
            destructive
            onConfirm={() => toast({ title: "Confirmed", variant: "destructive" })}
          />
        </View>
      ),
    },
    {
      id: "sheet",
      name: "Sheet",
      category: "Overlays",
      description: "Extends the Dialog component to display content that complements the main screen.",
      usage: `import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui";`,
      render: () => (
        <View>
          <Button variant="outline" label="Open Sheet" onPress={() => sheetOpen.set(true)} />
          <Sheet open={sheetOpen} onOpenChange={(v) => sheetOpen.set(v)} side="right">
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle text="Edit profile" />
                <SheetDescription text="Make changes to your profile here." />
              </SheetHeader>
              <View class="flex-1 gap-3">
                <Label text="Name" />
                <Input placeholder="Alan" />
              </View>
              <SheetFooter>
                <Button variant="outline" label="Close" onPress={() => sheetOpen.set(false)} />
                <Button label="Save" onPress={() => sheetOpen.set(false)} />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </View>
      ),
    },
    {
      id: "drawer",
      name: "Drawer",
      category: "Overlays",
      description: "A mobile-first bottom drawer component with safe-area padding and swipe dismiss.",
      usage: `import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "./ui";`,
      render: () => (
        <View>
          <Button testID="demo-drawer-open" variant="outline" label="Open Drawer" onPress={() => drawerOpen.set(true)} />
          <Drawer testID="demo-drawer" open={drawerOpen} onOpenChange={(v) => drawerOpen.set(v)}>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle text="Move Goal" />
                <DrawerDescription text="Set your daily activity goal." />
              </DrawerHeader>
              <Text class="py-4 text-center text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                350 kcal/day
              </Text>
              <DrawerFooter>
                <Button variant="outline" label="Cancel" onPress={() => drawerOpen.set(false)} />
                <Button label="Submit" onPress={() => drawerOpen.set(false)} />
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </View>
      ),
    },
    {
      id: "popover",
      name: "Popover",
      category: "Overlays",
      description: "Displays rich content in a portal, triggered by a button.",
      usage: `import { Popover } from "./ui";`,
      render: () => (
        <Popover
          testID="demo-popover"
          open={popOpen}
          onOpenChange={(v) => popOpen.set(v)}
          title="Dimensions"
          trigger={<Button variant="outline" label="Open Popover" />}
        >
          <Text class="text-xs text-zinc-500">Set the dimensions for the layer.</Text>
          <Input placeholder="Width: 100%" />
          <Button size="sm" label="Done" onPress={() => popOpen.set(false)} />
        </Popover>
      ),
    },
    {
      id: "tooltip",
      name: "Tooltip",
      category: "Overlays",
      description: "A native floating popup that displays information related to an element on hover.",
      usage: `import { Tooltip, Button } from "./ui";

<Tooltip content="Add to library">
  <Button variant="outline" label="Hover me" />
</Tooltip>`,
      render: () => (
        <Tooltip content="Add to library">
          <Button variant="outline" label="Hover me" />
        </Tooltip>
      ),
    },
    {
      id: "hover-card",
      name: "Hover Card",
      category: "Overlays",
      description: "For sighted users to preview content available behind a link.",
      usage: `import { HoverCard } from "./ui";`,
      render: () => (
        <HoverCard trigger={<Button variant="link" label="@nsgo-shadcn" />}>
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">@nsgo-shadcn</Text>
          <Text class="text-xs text-zinc-500 dark:text-zinc-400">
            64 native shadcn/ui components for NSGo TSX (100% shadcn v4 parity). Created Dec 2026.
          </Text>
        </HoverCard>
      ),
    },
    {
      id: "dropdown-menu",
      name: "Dropdown Menu",
      category: "Overlays",
      description: "Displays a menu to the user — such as a set of actions or functions.",
      usage: `import { DropdownMenu } from "./ui";`,
      render: () => (
        <DropdownMenu
          testID="demo-dropdown"
          label="My Account"
          trigger={<Button variant="outline" label="Open Menu" />}
          items={[
            { id: "profile", label: "Profile", shortcut: "⇧⌘P", onSelect: () => toast({ title: "Profile" }) },
            { id: "billing", label: "Billing", shortcut: "⌘B", onSelect: () => toast({ title: "Billing" }) },
            { id: "status", label: "Status Bar", checked: showStatus, onSelect: () => showStatus.update((v) => !v) },
            { id: "sep", separator: true },
            { id: "logout", label: "Log out", shortcut: "⇧⌘Q", destructive: true, onSelect: () => toast({ title: "Logged out" }) },
          ]}
        />
      ),
    },
    {
      id: "context-menu",
      name: "Context Menu",
      category: "Overlays",
      description: "Displays a menu located at the pointer, triggered by long-press or tap.",
      usage: `import { ContextMenu } from "./ui";`,
      render: () => (
        <ContextMenu
          title="Actions"
          items={[
            { id: "back", label: "Back", shortcut: "⌘[", onSelect: () => toast({ title: "Back" }) },
            { id: "reload", label: "Reload", shortcut: "⌘R", onSelect: () => toast({ title: "Reloaded" }) },
            { id: "sep", separator: true },
            { id: "inspect", label: "Inspect", onSelect: () => toast({ title: "Inspector opened" }) },
          ]}
        >
          <View class="h-32 w-72 items-center justify-center rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700">
            <Text class="text-xs text-zinc-500">Right-click here</Text>
          </View>
        </ContextMenu>
      ),
    },
    {
      id: "command",
      name: "Command",
      category: "Overlays",
      description: "Fast, composable, unstyled command menu for NSGo TSX.",
      usage: `import { CommandDialog } from "./ui";`,
      render: () => (
        <View class="items-center gap-2">
          <Button variant="outline" onPress={onOpenCommand}>
            <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-200">
              Open Command Menu
            </Text>
            <Kbd keys="⌘K" />
          </Button>
          <Text class="text-xs text-zinc-400">
            Searches all 64 components live.
          </Text>
        </View>
      ),
    },

    // ================= NAVIGATION =================
    {
      id: "tabs",
      name: "Tabs",
      category: "Navigation",
      description: "A set of layered sections of content displayed one at a time.",
      usage: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui";`,
      render: () => (
        <Tabs defaultValue="account" class="w-full max-w-sm">
          <TabsList>
            <TabsTrigger value="account" label="Account" />
            <TabsTrigger value="password" label="Password" />
          </TabsList>
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle text="Account" />
                <CardDescription text="Make changes to your account here." />
              </CardHeader>
              <CardContent><Input placeholder="Pedro Duarte" /></CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="password">
            <Card>
              <CardHeader>
                <CardTitle text="Password" />
                <CardDescription text="Change your password here." />
              </CardHeader>
              <CardContent><Input masked placeholder="New password" /></CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      ),
    },
    {
      id: "breadcrumb",
      name: "Breadcrumb",
      category: "Navigation",
      description: "Displays the path to the current resource using a hierarchy of links.",
      usage: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "./ui";`,
      render: () => (
        <Breadcrumb>
          <BreadcrumbItem><BreadcrumbLink label="Home" onPress={() => toast({ title: "Navigated to Home" })} /></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink label="Components" onPress={() => toast({ title: "Navigated to Components" })} /></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage label="Breadcrumb" /></BreadcrumbItem>
        </Breadcrumb>
      ),
    },
    {
      id: "pagination",
      name: "Pagination",
      category: "Navigation",
      description: "Pagination with page navigation, next and previous links.",
      usage: `import { Pagination } from "./ui";

<Pagination page={page} totalPages={5} onPageChange={page.set} />`,
      render: () => (
        <View class="items-center gap-2">
          <Pagination
            testID="demo-pagination"
            page={pageNum}
            totalPages={5}
            onPageChange={(p) => pageNum.set(p)}
          />
          <Text class="font-mono text-xs text-zinc-400">{() => `Page ${pageNum()} of 5`}</Text>
        </View>
      ),
    },
    {
      id: "menubar",
      name: "Menubar",
      category: "Navigation",
      description: "A visually persistent menu common in desktop applications.",
      usage: `import { Menubar } from "./ui";`,
      render: () => (
        <Menubar
          menus={[
            { id: "file", label: "File", items: [{ id: "new", label: "New Tab", shortcut: "⌘T", onSelect: () => toast({ title: "New Tab" }) }, { id: "win", label: "New Window", shortcut: "⌘N", onSelect: () => toast({ title: "New Window" }) }] },
            { id: "edit", label: "Edit", items: [{ id: "undo", label: "Undo", shortcut: "⌘Z", onSelect: () => toast({ title: "Undo" }) }, { id: "redo", label: "Redo", shortcut: "⇧⌘Z", onSelect: () => toast({ title: "Redo" }) }] },
            { id: "view", label: "View", items: [{ id: "reload", label: "Reload", shortcut: "⌘R", onSelect: () => toast({ title: "Reloaded" }) }] },
          ]}
        />
      ),
    },

    // ================= LAYOUT =================
    {
      id: "accordion",
      name: "Accordion",
      category: "Layout",
      description: "A vertically stacked set of interactive headings that each reveal a section of content.",
      usage: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./ui";`,
      render: () => (
        <Accordion defaultValue="item-1" class="w-full max-w-md">
          <AccordionItem value="item-1">
            <AccordionTrigger title="Is it accessible?" />
            <AccordionContent>
              <Text class="text-xs text-zinc-500">Yes. It adheres to native platform accessibility roles.</Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger title="Is it styled?" />
            <AccordionContent>
              <Text class="text-xs text-zinc-500">Yes. It comes with clean shadcn/ui Tailwind defaults.</Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger title="Is it animated?" />
            <AccordionContent>
              <Text class="text-xs text-zinc-500">Yes. Powered by native LayoutAnimation spring transitions.</Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ),
    },
    {
      id: "collapsible",
      name: "Collapsible",
      category: "Layout",
      description: "An interactive component which expands/collapses a panel.",
      usage: `import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./ui";`,
      render: () => (
        <Collapsible class="w-full max-w-xs">
          <View class="flex-row items-center justify-between">
            <Text class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              @nsgo-shadcn starred 3 repos
            </Text>
            <CollapsibleTrigger>
              <Button testID="demo-collapsible-trigger" size="sm" variant="ghost">
                <Icon name="chevrons-up-down" size={14} tone="muted" />
              </Button>
            </CollapsibleTrigger>
          </View>
          <View class="rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">
            <Text class="font-mono text-xs text-zinc-800 dark:text-zinc-200">nsgo-dev/nsgo</Text>
          </View>
          <CollapsibleContent class="gap-2">
            <View class="rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">
              <Text class="font-mono text-xs text-zinc-800 dark:text-zinc-200">nsgo-dev/nsgo-tsx</Text>
            </View>
            <View class="rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">
              <Text class="font-mono text-xs text-zinc-800 dark:text-zinc-200">Heyana/nsgo-shadcn</Text>
            </View>
          </CollapsibleContent>
        </Collapsible>
      ),
    },
    {
      id: "separator",
      name: "Separator",
      category: "Layout",
      description: "Visually or semantically separates content.",
      usage: `import { Separator } from "./ui";`,
      render: () => (
        <View class="w-full max-w-xs gap-3">
          <View class="gap-1">
            <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">NSGo Shadcn</Text>
            <Text class="text-xs text-zinc-500">An open-code UI component library.</Text>
          </View>
          <Separator />
          <View class="h-5 flex-row items-center gap-3">
            <Text class="text-xs text-zinc-700 dark:text-zinc-300">Docs</Text>
            <Separator orientation="vertical" />
            <Text class="text-xs text-zinc-700 dark:text-zinc-300">Source</Text>
            <Separator orientation="vertical" />
            <Text class="text-xs text-zinc-700 dark:text-zinc-300">CLI</Text>
          </View>
        </View>
      ),
    },
    {
      id: "scroll-area",
      name: "Scroll Area",
      category: "Layout",
      description: "Augments native scroll functionality for custom, cross-platform styling.",
      usage: `import { ScrollArea } from "./ui";`,
      render: () => (
        <ScrollArea class="h-44 w-56 p-3">
          <View class="gap-2">
            <Text class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Tags</Text>
            {["v1.0.0", "v0.2.0", "v0.1.0", "button", "dialog", "data-table", "calendar", "sidebar"].map((tag) => (
              <View class="gap-2">
                <Text class="font-mono text-xs text-zinc-600 dark:text-zinc-400">{tag}</Text>
                <Separator />
              </View>
            ))}
          </View>
        </ScrollArea>
      ),
    },
    {
      id: "sidebar",
      name: "Sidebar",
      category: "Layout",
      description: "A composable, collapsible sidebar component for workspace navigation.",
      usage: `import { Sidebar } from "./ui";`,
      render: () => (
        <Sidebar
          title="Acme Inc"
          subtitle="Enterprise"
          activeId={miniSidebarTab}
          onSelect={(id) => miniSidebarTab.set(id)}
          collapsed={miniSidebarCollapsed}
          onToggleCollapse={() => miniSidebarCollapsed.update((v) => !v)}
          items={[
            { id: "inbox", label: "Inbox", icon: "inbox", badge: "12" },
            { id: "projects", label: "Projects", icon: "folder", badge: "4" },
            { id: "settings", label: "Settings", icon: "settings" },
          ]}
        />
      ),
    },
    {
      id: "resizable",
      name: "Resizable",
      category: "Layout",
      description: "Accessible resizable panel groups and split handles.",
      usage: `import { ResizableSplit } from "./ui";`,
      render: () => (
        <View class="w-full max-w-md">
          <ResizableSplit
            testID="demo-resizable"
            left={
              <View class="h-28 items-center justify-center">
                <Text class="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Panel One</Text>
              </View>
            }
            right={
              <View class="h-28 items-center justify-center">
                <Text class="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Panel Two</Text>
              </View>
            }
          />
        </View>
      ),
    },
    {
      id: "button-group",
      name: "Button Group",
      category: "Actions",
      description: "Groups related buttons and text segments with shared borders.",
      usage: `import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Button } from "./ui";`,
      render: () => {
        const selectedCount = signal(3);
        return (
          <ButtonGroup testID="demo-button-group">
            <Button
              testID="demo-btngroup-archive"
              variant="ghost"
              size="sm"
              label="Archive"
              onPress={() => {
                selectedCount.update((n) => Math.max(0, n - 1));
                toast({ title: "Archived item", variant: "success" });
              }}
            />
            <ButtonGroupSeparator />
            <Button
              testID="demo-btngroup-report"
              variant="ghost"
              size="sm"
              label="Report"
              onPress={() => toast({ title: "Reported for review" })}
            />
            <ButtonGroupSeparator />
            <ButtonGroupText>
              <Text class="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                {() => `${selectedCount()} selected`}
              </Text>
            </ButtonGroupText>
          </ButtonGroup>
        );
      },
    },
    {
      id: "spinner",
      name: "Spinner",
      category: "Feedback",
      description: "Minimal animated loading indicator for buttons and async states.",
      usage: `import { Spinner } from "./ui";`,
      render: () => (
        <View class="flex-row items-center gap-4">
          <Spinner testID="demo-spinner" />
          <Spinner class="size-6" />
          <View class="flex-row items-center gap-2 rounded-md border border-zinc-200 px-3 py-1.5 dark:border-zinc-800">
            <Spinner class="size-3.5" />
            <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">Building bundle…</Text>
          </View>
        </View>
      ),
    },
    {
      id: "sonner",
      name: "Sonner",
      category: "Feedback",
      description: "Opinionated toast stack compatible with shadcn/ui sonner Toaster & toast API.",
      usage: `import { Toaster, toast } from "./ui/sonner";`,
      render: () => (
        <View class="flex-row items-center gap-2">
          <Button
            testID="demo-sonner-btn"
            variant="outline"
            label="Show Sonner Toast"
            onPress={() =>
              toast({
                title: "Event has been created",
                description: "Sunday, December 03, 2026 at 9:00 AM",
                variant: "success",
              })
            }
          />
        </View>
      ),
    },
    {
      id: "field",
      name: "Field",
      category: "Forms",
      description: "Composable form field layout with label, description, and error slots.",
      usage: `import { Field, FieldGroup, FieldLabel, FieldDescription, Input } from "./ui";`,
      render: () => {
        const wsName = signal("nsgo-shadcn");
        return (
          <View class="w-full max-w-sm">
            <FieldGroup>
              <Field>
                <FieldLabel text="Workspace Name" required />
                <Input
                  testID="demo-field-input"
                  value={wsName}
                  onChange={(v) => wsName.set(v)}
                  placeholder="nsgo-shadcn"
                />
                <FieldDescription text="This will appear in your CLI config and team sidebar." />
              </Field>
            </FieldGroup>
          </View>
        );
      },
    },
    {
      id: "input-group",
      name: "Input Group",
      category: "Forms",
      description: "Input container with inline prefix/suffix addons and compact action buttons.",
      usage: `import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupButton } from "./ui";`,
      render: () => {
        const domain = signal("ui.shadcn.com");
        return (
          <View class="w-full max-w-sm">
            <InputGroup testID="demo-input-group">
              <InputGroupAddon>
                <InputGroupText text="https://" />
              </InputGroupAddon>
              <InputGroupInput
                testID="demo-input-group-input"
                value={domain}
                onChange={(v) => domain.set(v)}
                placeholder="ui.shadcn.com"
              />
              <InputGroupAddon>
                <InputGroupButton
                  testID="demo-input-group-copy"
                  size="xs"
                  label="Copy"
                  onPress={() =>
                    toast({
                      title: "Copied URL",
                      description: `https://${domain()}`,
                      variant: "success",
                    })
                  }
                />
              </InputGroupAddon>
            </InputGroup>
          </View>
        );
      },
    },
    {
      id: "native-select",
      name: "Native Select",
      category: "Forms",
      description: "Lightweight select control backed by native NSGo popover selection.",
      usage: `import { NativeSelect } from "./ui";`,
      render: () => {
        const val = signal("apple");
        return (
          <View class="w-60">
            <NativeSelect
              testID="demo-native-select"
              value={val}
              onValueChange={(v) => val.set(v)}
              options={[
                { value: "apple", label: "Apple" },
                { value: "banana", label: "Banana" },
                { value: "blueberry", label: "Blueberry" },
              ]}
            />
          </View>
        );
      },
    },
    {
      id: "item",
      name: "Item",
      category: "Display",
      description: "Versatile list row component with media, title, description, and trailing actions.",
      usage: `import { ItemGroup, Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions } from "./ui";`,
      render: () => (
        <View class="w-full max-w-md">
          <ItemGroup>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <Text class="text-xs font-semibold text-zinc-700 dark:text-zinc-200">NS</Text>
              </ItemMedia>
              <ItemContent>
                <ItemTitle text="NSGo Shadcn v1.1" />
                <ItemDescription text="64 zero-dependency native TSX components." />
              </ItemContent>
              <ItemActions>
                <Button
                  testID="demo-item-open"
                  size="sm"
                  variant="outline"
                  label="Open"
                  onPress={() => toast({ title: "Opened NSGo Shadcn v1.1" })}
                />
              </ItemActions>
            </Item>
          </ItemGroup>
        </View>
      ),
    },
    {
      id: "navigation-menu",
      name: "Navigation Menu",
      category: "Navigation",
      description: "Top-level navigation bar with expandable content panels and links.",
      usage: `import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "./ui";`,
      render: () => (
        <View class="w-full max-w-md">
          <NavigationMenu testID="demo-nav-menu" defaultValue="getting-started">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  testID="demo-nav-getting-started"
                  value="getting-started"
                  label="Getting Started"
                />
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  testID="demo-nav-components"
                  value="components"
                  label="Components"
                />
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuContent value="getting-started">
              <NavigationMenuLink
                title="Introduction"
                description="Copy-into-app components for NSGo TSX."
                onPress={() => toast({ title: "Introduction" })}
              />
              <NavigationMenuLink
                title="Installation"
                description="Run nsgo-shadcn init to configure tokens."
                onPress={() => toast({ title: "Installation" })}
              />
            </NavigationMenuContent>
            <NavigationMenuContent value="components">
              <NavigationMenuLink
                title="Overlays"
                description="Dialog, Sheet, Popover, Select, and Combobox."
                onPress={() => toast({ title: "Overlays" })}
              />
            </NavigationMenuContent>
          </NavigationMenu>
        </View>
      ),
    },
    {
      id: "direction",
      name: "Direction",
      category: "Layout",
      description: "Provides LTR / RTL layout direction context for localized interfaces.",
      usage: `import { DirectionProvider } from "./ui";`,
      render: () => (
        <View class="w-full max-w-sm gap-2">
          <DirectionProvider dir="ltr" class="w-full rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">LTR aligned content</Text>
          </DirectionProvider>
          <DirectionProvider dir="rtl" class="w-full rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">RTL aligned content</Text>
          </DirectionProvider>
        </View>
      ),
    },
    {
      id: "attachment",
      name: "Attachment",
      category: "Chat",
      description: "Compact file and media attachment chip with metadata and remove actions.",
      usage: `import { AttachmentGroup, Attachment, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction } from "./ui";`,
      render: () => {
        const visible = signal(true);
        return (
          <View class="items-center gap-3">
            {() =>
              visible() ? (
                <AttachmentGroup>
                  <Attachment>
                    <AttachmentMedia variant="icon">
                      <Text class="text-xs font-semibold text-zinc-600 dark:text-zinc-300">PDF</Text>
                    </AttachmentMedia>
                    <AttachmentContent>
                      <AttachmentTitle text="architecture-spec.pdf" />
                      <AttachmentDescription text="1.4 MB" />
                    </AttachmentContent>
                    <AttachmentActions>
                      <AttachmentAction
                        testID="demo-attachment-remove"
                        icon="x"
                        onPress={() => visible.set(false)}
                      />
                    </AttachmentActions>
                  </Attachment>
                </AttachmentGroup>
              ) : (
                <Button
                  testID="demo-attachment-restore"
                  size="sm"
                  variant="outline"
                  label="Restore Attachment"
                  onPress={() => visible.set(true)}
                />
              )
            }
          </View>
        );
      },
    },
    {
      id: "bubble",
      name: "Bubble",
      category: "Chat",
      description: "Chat message bubble with 7 semantic variants and reaction slots.",
      usage: `import { BubbleGroup, Bubble, BubbleContent } from "./ui";`,
      render: () => (
        <View class="w-full max-w-sm gap-2">
          <BubbleGroup align="start">
            <Bubble variant="secondary">
              <BubbleContent text="Does nsgo-shadcn support 100% shadcn v4 exports?" />
            </Bubble>
          </BubbleGroup>
          <BubbleGroup align="end">
            <Bubble variant="default">
              <BubbleContent inverted text="Yes — all 61 upstream components and 331 exports match!" />
            </Bubble>
          </BubbleGroup>
        </View>
      ),
    },
    {
      id: "marker",
      name: "Marker",
      category: "Chat",
      description: "Timeline divider and status marker for message threads.",
      usage: `import { Marker, MarkerIcon, MarkerContent } from "./ui";`,
      render: () => (
        <View class="w-full max-w-sm gap-3">
          <Marker variant="separator">
            <MarkerContent text="Today" />
          </Marker>
          <Marker variant="border">
            <MarkerIcon icon="sparkles" />
            <MarkerContent text="New messages below" />
          </Marker>
        </View>
      ),
    },
    {
      id: "message",
      name: "Message",
      category: "Chat",
      description: "Structured conversation row with avatar, header, bubble content, and footer.",
      usage: `import { MessageGroup, Message, MessageAvatar, MessageContent, MessageHeader, MessageFooter, Bubble, BubbleContent } from "./ui";`,
      render: () => (
        <View class="w-full max-w-md">
          <MessageGroup>
            <Message from="assistant">
              <MessageAvatar initials="AI" />
              <MessageContent>
                <MessageHeader author="Gemini" time="15:02" />
                <Bubble variant="secondary">
                  <BubbleContent text="Diff report is 100% green across all 61 upstream components." />
                </Bubble>
                <MessageFooter text="Verified" />
              </MessageContent>
            </Message>
          </MessageGroup>
        </View>
      ),
    },
    {
      id: "message-scroller",
      name: "Message Scroller",
      category: "Chat",
      description: "Scrollable message viewport with jump-to-latest control.",
      usage: `import { MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton } from "./ui";`,
      render: () => (
        <View class="w-full max-w-md">
          <MessageScroller>
            <MessageScrollerViewport class="max-h-44">
              <MessageScrollerContent>
                <MessageScrollerItem>
                  <Bubble variant="secondary"><BubbleContent text="Initializing NSGo TSX runtime…" /></Bubble>
                </MessageScrollerItem>
                <MessageScrollerItem>
                  <Bubble variant="secondary"><BubbleContent text="Loaded 64 native shadcn components." /></Bubble>
                </MessageScrollerItem>
                <MessageScrollerItem class="items-end">
                  <Bubble variant="default"><BubbleContent inverted text="Run visual audit on macOS." /></Bubble>
                </MessageScrollerItem>
                <MessageScrollerItem>
                  <Bubble variant="secondary"><BubbleContent text="All 61 upstream v4 components verified." /></Bubble>
                </MessageScrollerItem>
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <View class="border-t border-zinc-100 py-2 dark:border-zinc-900">
              <MessageScrollerButton
                label="Jump to latest"
                onPress={() => toast({ title: "Scrolled to latest message" })}
              />
            </View>
          </MessageScroller>
        </View>
      ),
    },
  ];
}
