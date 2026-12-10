import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import {
  ContextMenu as BaseContextMenu,
  MenuItem as BaseMenuItem,
  MenuSeparator as BaseMenuSeparator,
} from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn } from "../lib/utils";
import { Kbd } from "./kbd";
import type { DropdownMenuItemSpec } from "./dropdown-menu";

export interface ContextMenuProps {
  title?: string;
  items: readonly DropdownMenuItemSpec[];
  testID?: string;
  class?: string;
  children?: JSX.Element;
}

export function ContextMenu(props: ContextMenuProps) {
  return (
    <BaseContextMenu
      testID={props.testID}
      offset={4}
      popupClass="min-w-52 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950"
      trigger={<View class={props.class}>{props.children}</View>}
    >
      <MotionSurface preset="popover" class="w-full">
        <If when={Boolean(props.title)}>
          <Text class="px-2 py-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {props.title}
          </Text>
        </If>
        <Each of={props.items} key={(it) => it.id}>
          {(it) => (
            <If
              when={!it().separator}
              else={
                <BaseMenuSeparator class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
              }
            >
              <BaseMenuItem
                testID={props.testID ? `${props.testID}-item-${it().id}` : undefined}
                disabled={it().disabled}
                onSelect={() => it().onSelect?.()}
                class={cn(
                  "flex-row items-center justify-between rounded-md px-2 py-1.5 transition-colors",
                  it().disabled
                    ? "opacity-40"
                    : it().destructive
                      ? "hover:bg-red-50 dark:hover:bg-red-950/40"
                      : "hover:bg-zinc-100 dark:hover:bg-zinc-800",
                )}
              >
                <Text
                  class={cn(
                    "text-sm",
                    it().destructive
                      ? "font-medium text-red-600 dark:text-red-400"
                      : "text-zinc-900 dark:text-zinc-100",
                  )}
                >
                  {it().label ?? ""}
                </Text>
                <If when={Boolean(it().shortcut)}>
                  <Kbd keys={it().shortcut!} />
                </If>
              </BaseMenuItem>
            </If>
          )}
        </Each>
      </MotionSurface>
    </BaseContextMenu>
  );
}

export function ContextMenuTrigger(props: { class?: string; children?: JSX.Element }) {
  return <View class={props.class}>{props.children}</View>;
}

export function ContextMenuPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function ContextMenuContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <MotionSurface
      preset="popover"
      class={cn("min-w-44 gap-0.5 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}
    >
      {props.children}
    </MotionSurface>
  );
}

export function ContextMenuGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function ContextMenuLabel(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function ContextMenuItem(props: { label?: string; destructive?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onSelect} class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class={cn("text-sm", props.destructive ? "text-red-600 dark:text-red-400" : "text-zinc-900 dark:text-zinc-100")}>{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function ContextMenuCheckboxItem(props: { label?: string; checked?: boolean; onCheckedChange?: (v: boolean) => void; class?: string; children?: JSX.Element }) {
  return (
    <ContextMenuItem onSelect={() => props.onCheckedChange?.(!props.checked)} class={props.class}>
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
    </ContextMenuItem>
  );
}

export function ContextMenuRadioGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function ContextMenuRadioItem(props: { label?: string; selected?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <ContextMenuItem onSelect={props.onSelect} class={props.class}>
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
    </ContextMenuItem>
  );
}

export function ContextMenuSeparator(props: { class?: string }) {
  return <View class={cn("my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function ContextMenuShortcut(props: { keys?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("ml-auto font-mono text-xs text-zinc-400", props.class)}>{props.keys}{props.children}</Text>;
}

export function ContextMenuSub(props: { children?: JSX.Element }) {
  return <View class="gap-0.5">{props.children}</View>;
}

export function ContextMenuSubTrigger(props: { label?: string; class?: string; children?: JSX.Element }) {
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

export function ContextMenuSubContent(props: { class?: string; children?: JSX.Element }) {
  return <ContextMenuContent class={props.class}>{props.children}</ContextMenuContent>;
}
