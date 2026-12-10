import { Scroll, signal, Text, View } from "nsgo";
import { Input as BaseInput, Popover as BasePopover } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

export interface ComboboxProps {
  value: MaybeAccessor<string>;
  onValueChange?: (value: string) => void;
  options: readonly ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  class?: string;
  testID?: string;
}

export function Combobox(props: ComboboxProps) {
  const open = signal(false);
  const query = signal("");
  const current = () => resolve(props.value);
  const selected = () => props.options.find((o) => o.value === current());

  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.options;
    return props.options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.description?.toLowerCase().includes(q) ?? false),
    );
  };

  return (
    <BasePopover
      testID={props.testID ? `${props.testID}-popover` : undefined}
      open={open()}
      onPress
      placement="bottom"
      align="start"
      offset={6}
      closeOnPressOutside
      closeOnEscape
      onOpenChange={(e) => {
        if (!e.open) query.set("");
        open.set(e.open);
      }}
      popupClass="w-72 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-950"
      trigger={
        <View
          testID={props.testID}
          role="button"
          class={cn(
            "h-9 w-full flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900",
            props.class,
          )}
        >
          <Text
            class={cn(
              "text-sm",
              selected()
                ? "text-zinc-950 dark:text-zinc-50"
                : "text-zinc-400 dark:text-zinc-500",
            )}
          >
            {selected()?.label ?? props.placeholder ?? "Select item..."}
          </Text>
          <Text class="text-xs text-zinc-400">⇅</Text>
        </View>
      }
    >
      <View class="w-full">
        <View class="border-b border-zinc-200 px-3 py-1.5 dark:border-zinc-800">
          <BaseInput
            testID={props.testID ? `${props.testID}-search` : undefined}
            value={query()}
            onChange={(e) => query.set(e.value)}
            placeholder={props.searchPlaceholder ?? "Search options..."}
            class="h-8 w-full bg-transparent text-sm text-zinc-950 dark:text-zinc-50"
          />
        </View>
        <Scroll class="max-h-60">
          <View class="gap-0.5 p-1">
            <If
              when={filtered().length > 0}
              else={
                <Text class="py-5 text-center text-xs text-zinc-400">
                  {props.emptyText ?? "No matching option."}
                </Text>
              }
            >
              <Each of={filtered()} key={(opt) => opt.value}>
                {(opt) => {
                  const isSel = () => current() === opt().value;
                  return (
                    <View
                      testID={props.testID ? `${props.testID}-opt-${opt().value}` : undefined}
                      onPress={() => {
                        props.onValueChange?.(opt().value);
                        query.set("");
                        open.set(false);
                      }}
                      class={cn(
                        "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
                        isSel()
                          ? "bg-zinc-100 dark:bg-zinc-800"
                          : "hover:bg-zinc-100/70 dark:hover:bg-zinc-800/60",
                      )}
                    >
                      <View class="gap-0.5">
                        <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {opt().label}
                        </Text>
                        <If when={Boolean(opt().description)}>
                          <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                            {opt().description}
                          </Text>
                        </If>
                      </View>
                      <If when={isSel()}>
                        <Text class="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                          ✓
                        </Text>
                      </If>
                    </View>
                  );
                }}
              </Each>
            </If>
          </View>
        </Scroll>
      </View>
    </BasePopover>
  );
}
