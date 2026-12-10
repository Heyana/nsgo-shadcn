import { Scroll, signal, Text, View } from "nsgo";
import { Dialog as BaseDialog, Input as BaseInput } from "nsgo/base";
import { resolve, type MaybeAccessor } from "../lib/utils";
import { Kbd } from "./kbd";

export interface CommandEntry {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandDialogProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  items: readonly CommandEntry[];
  placeholder?: string;
  testID?: string;
}

export function CommandDialog(props: CommandDialogProps) {
  const query = signal("");
  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.items;
    return props.items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  };

  return (
    <BaseDialog
      testID={props.testID}
      backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
      open={resolve(props.open)}
      animation="fade"
      closeOnBackdropPress
      closeOnEscape
      onOpenChange={(e) => {
        if (!e.open) query.set("");
        props.onOpenChange?.(e.open);
      }}
      backdropClass="bg-black/45"
      class="self-center mt-20 w-[480px] max-w-[92%]"
    >
      <View class="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
        <View class="border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
          <BaseInput
            testID={props.testID ? `${props.testID}-input` : undefined}
            value={query()}
            onChange={(e) => query.set(e.value)}
            placeholder={props.placeholder ?? "Type a command or search..."}
            class="h-9 w-full bg-transparent text-sm text-zinc-950 dark:text-zinc-50"
          />
        </View>

        <Scroll class="max-h-72">
          <View class="gap-1 p-2">
            <If
              when={filtered().length > 0}
              else={
                <Text class="py-6 text-center text-sm text-zinc-400">
                  No results found.
                </Text>
              }
            >
              <Each of={filtered()} key={(item) => item.id}>
                {(item) => (
                  <View
                    testID={`cmd-item-${item().id}`}
                    onPress={() => {
                      item().onSelect();
                      query.set("");
                      props.onOpenChange?.(false);
                    }}
                    class="flex-row items-center justify-between rounded-lg px-3 py-2 transition-colors hover:bg-zinc-100 active:scale-[0.99] dark:hover:bg-zinc-800"
                  >
                    <View class="flex-row items-center gap-2">
                      <Text class="text-[11px] font-medium text-zinc-400">
                        {item().group}
                      </Text>
                      <Text class="text-sm text-zinc-900 dark:text-zinc-100">
                        {item().label}
                      </Text>
                    </View>
                    <If when={Boolean(item().shortcut)}>
                      <Kbd keys={item().shortcut!} />
                    </If>
                  </View>
                )}
              </Each>
            </If>
          </View>
        </Scroll>
      </View>
    </BaseDialog>
  );
}
