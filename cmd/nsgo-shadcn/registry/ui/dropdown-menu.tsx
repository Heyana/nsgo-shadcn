import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import {
  Menu as BaseMenu,
  MenuItem as BaseMenuItem,
  MenuSeparator as BaseMenuSeparator,
} from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { Kbd } from "./kbd";

export interface DropdownMenuItemSpec {
  id: string;
  label?: string;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  checked?: MaybeAccessor<boolean>;
  separator?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  label?: string;
  trigger: JSX.Element;
  items: readonly DropdownMenuItemSpec[];
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  testID?: string;
  class?: string;
}

export function DropdownMenu(props: DropdownMenuProps) {
  return (
    <BaseMenu
      testID={props.testID}
      placement={props.placement ?? "bottom"}
      align={props.align ?? "start"}
      offset={6}
      popupClass="min-w-52 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950"
      trigger={props.trigger}
      class={props.class}
    >
      <If when={Boolean(props.label)}>
        <Text class="px-2 py-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          {props.label}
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
              <View class="flex-row items-center gap-2">
                <If when={it().checked !== undefined}>
                  <Text class="w-3 text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {resolve(it().checked!) ? "✓" : ""}
                  </Text>
                </If>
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
              </View>
              <If when={Boolean(it().shortcut)}>
                <Kbd keys={it().shortcut!} />
              </If>
            </BaseMenuItem>
          </If>
        )}
      </Each>
    </BaseMenu>
  );
}

export function DropdownMenuTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return <View role="button" onPress={props.onPress} class={props.class}>{props.children}</View>;
}

export function DropdownMenuPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function DropdownMenuContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("min-w-44 gap-0.5 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function DropdownMenuGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function DropdownMenuLabel(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function DropdownMenuItem(props: { label?: string; destructive?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onSelect} class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class={cn("text-sm", props.destructive ? "text-red-600 dark:text-red-400" : "text-zinc-900 dark:text-zinc-100")}>{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function DropdownMenuCheckboxItem(props: { label?: string; checked?: boolean; onCheckedChange?: (v: boolean) => void; class?: string; children?: JSX.Element }) {
  return (
    <DropdownMenuItem onSelect={() => props.onCheckedChange?.(!props.checked)} class={props.class}>
      <View class="flex-row items-center gap-2">
        <Text class="w-4 text-xs text-zinc-900 dark:text-zinc-100">{props.checked ? "✓" : ""}</Text>
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </DropdownMenuItem>
  );
}

export function DropdownMenuRadioGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function DropdownMenuRadioItem(props: { label?: string; selected?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <DropdownMenuItem onSelect={props.onSelect} class={props.class}>
      <View class="flex-row items-center gap-2">
        <Text class="w-4 text-xs text-zinc-900 dark:text-zinc-100">{props.selected ? "●" : ""}</Text>
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </DropdownMenuItem>
  );
}

export function DropdownMenuSeparator(props: { class?: string }) {
  return <View class={cn("my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function DropdownMenuShortcut(props: { keys?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("ml-auto font-mono text-xs text-zinc-400", props.class)}>{props.keys}{props.children}</Text>;
}

export function DropdownMenuSub(props: { children?: JSX.Element }) {
  return <View class="gap-0.5">{props.children}</View>;
}

export function DropdownMenuSubTrigger(props: { label?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
      <Text class="text-xs text-zinc-400">›</Text>
    </View>
  );
}

export function DropdownMenuSubContent(props: { class?: string; children?: JSX.Element }) {
  return <DropdownMenuContent class={props.class}>{props.children}</DropdownMenuContent>;
}
