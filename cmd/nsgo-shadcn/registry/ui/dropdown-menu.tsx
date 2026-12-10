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
