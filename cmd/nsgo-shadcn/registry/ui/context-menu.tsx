import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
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
  const open = signal(false);

  return (
    <View class={props.class}>
      <View
        testID={props.testID ? `${props.testID}-trigger` : undefined}
        onLongPress={() => open.set(true)}
        onPress={() => open.set(true)}
      >
        {props.children}
      </View>

      <BaseDialog
        testID={props.testID}
        backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
        open={open()}
        animation="fade"
        closeOnBackdropPress
        closeOnEscape
        onOpenChange={(e) => open.set(e.open)}
        backdropClass="bg-black/20"
        class="self-center my-auto w-60 max-w-[90%]"
      >
        <View class="w-full gap-0.5 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          <If when={Boolean(props.title)}>
            <Text class="px-2.5 py-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              {props.title}
            </Text>
          </If>
          <Each of={props.items} key={(it) => it.id}>
            {(it) => (
              <If
                when={!it().separator}
                else={<View class="my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800" />}
              >
                <View
                  testID={props.testID ? `${props.testID}-item-${it().id}` : undefined}
                  onPress={() => {
                    if (it().disabled) return;
                    it().onSelect?.();
                    open.set(false);
                  }}
                  class={cn(
                    "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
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
                </View>
              </If>
            )}
          </Each>
        </View>
      </BaseDialog>
    </View>
  );
}
