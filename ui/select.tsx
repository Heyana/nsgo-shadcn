import { Scroll, signal, Text, View } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface SelectProps {
  value: MaybeAccessor<string>;
  onValueChange?: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  testID?: string;
}

export function Select(props: SelectProps) {
  const open = signal(false);
  const current = () => resolve(props.value);
  const selectedOption = () =>
    props.options.find((opt) => opt.value === current());
  const isDisabled = () => Boolean(resolve(props.disabled));

  return (
    <BasePopover
      testID={props.testID ? `${props.testID}-popover` : undefined}
      open={open()}
      disabled={isDisabled()}
      onPress
      placement="bottom"
      align="start"
      offset={6}
      closeOnPressOutside
      closeOnEscape
      onOpenChange={(e) => open.set(e.open)}
      popupClass="w-64 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-950"
      trigger={
        <View
          testID={props.testID}
          role="button"
          class={cn(
            "h-9 w-full flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900",
            isDisabled() && "opacity-50",
            props.class,
          )}
        >
          <Text
            class={cn(
              "text-sm",
              selectedOption()
                ? "text-zinc-950 dark:text-zinc-50"
                : "text-zinc-400 dark:text-zinc-500",
            )}
          >
            {selectedOption()?.label ?? props.placeholder ?? "Select an option"}
          </Text>
          <Text class="text-xs text-zinc-400">▾</Text>
        </View>
      }
    >
      <Scroll class="max-h-64">
        <View class="gap-0.5 p-1">
          <Each of={props.options} key={(opt) => opt.value}>
            {(opt) => {
              const isSelected = () => current() === opt().value;
              return (
                <View
                  testID={props.testID ? `${props.testID}-opt-${opt().value}` : undefined}
                  onPress={() => {
                    props.onValueChange?.(opt().value);
                    open.set(false);
                  }}
                  class={cn(
                    "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
                    isSelected()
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
                  <If when={isSelected()}>
                    <Text class="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      ✓
                    </Text>
                  </If>
                </View>
              );
            }}
          </Each>
        </View>
      </Scroll>
    </BasePopover>
  );
}
