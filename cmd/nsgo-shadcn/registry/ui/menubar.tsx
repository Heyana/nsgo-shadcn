import type { JSX } from "nsgo";
import { Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn } from "../lib/utils";
import { DropdownMenu, type DropdownMenuItemSpec } from "./dropdown-menu";

export interface MenubarMenuSpec {
  id: string;
  label: string;
  items: readonly DropdownMenuItemSpec[];
}

export interface MenubarProps {
  menus: readonly MenubarMenuSpec[];
  class?: string;
  testID?: string;
}

export function Menubar(props: MenubarProps) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "flex-row items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <Each of={props.menus} key={(m) => m.id}>
        {(m) => (
          <DropdownMenu
            testID={props.testID ? `${props.testID}-${m().id}` : undefined}
            label={m().label}
            items={m().items}
            trigger={
              <View class="rounded-md px-2.5 py-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800">
                <Text class="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  {m().label}
                </Text>
              </View>
            }
          />
        )}
      </Each>
    </View>
  );
}

export function MenubarMenu(props: { children?: JSX.Element }) {
  return <View class="flex-row items-center">{props.children}</View>;
}

export function MenubarTrigger(props: { label?: string; onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onPress} class={cn("rounded-sm px-2.5 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-zinc-800 dark:text-zinc-200">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function MenubarPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function MenubarContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <MotionSurface
      preset="popover"
      class={cn("min-w-44 gap-0.5 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}
    >
      {props.children}
    </MotionSurface>
  );
}

export function MenubarGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function MenubarLabel(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function MenubarItem(props: { label?: string; destructive?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onSelect} class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class={cn("text-sm", props.destructive ? "text-red-600 dark:text-red-400" : "text-zinc-900 dark:text-zinc-100")}>{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function MenubarCheckboxItem(props: { label?: string; checked?: boolean; onCheckedChange?: (v: boolean) => void; class?: string; children?: JSX.Element }) {
  return (
    <MenubarItem onSelect={() => props.onCheckedChange?.(!props.checked)} class={props.class}>
      <View class="flex-row items-center gap-2">
        <View class="size-4 items-center justify-center">
          <If when={Boolean(props.checked)}>
            <Icon name="check" size={12} strokeWidth={2.4} />
          </If>
        </View>
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </MenubarItem>
  );
}

export function MenubarRadioGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function MenubarRadioItem(props: { label?: string; selected?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <MenubarItem onSelect={props.onSelect} class={props.class}>
      <View class="flex-row items-center gap-2">
        <View class="size-4 items-center justify-center">
          <If when={Boolean(props.selected)}>
            <Icon name="dot" size={14} strokeWidth={3} />
          </If>
        </View>
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </MenubarItem>
  );
}

export function MenubarSeparator(props: { class?: string }) {
  return <View class={cn("my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function MenubarShortcut(props: { keys?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("ml-auto font-mono text-xs text-zinc-400", props.class)}>{props.keys}{props.children}</Text>;
}

export function MenubarSub(props: { children?: JSX.Element }) {
  return <View class="gap-0.5">{props.children}</View>;
}

export function MenubarSubTrigger(props: { label?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
      <Icon name="chevron-right" size={12} tone="muted" />
    </View>
  );
}

export function MenubarSubContent(props: { class?: string; children?: JSX.Element }) {
  return <MenubarContent class={props.class}>{props.children}</MenubarContent>;
}
