import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import {
  ContextMenu as BaseContextMenu,
  MenuItem as BaseMenuItem,
  MenuSeparator as BaseMenuSeparator,
} from "nsgo/base";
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
    </BaseContextMenu>
  );
}
