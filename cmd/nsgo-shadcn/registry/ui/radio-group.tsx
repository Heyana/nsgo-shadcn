import { context, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

interface RadioContextValue {
  value: () => string;
  onValueChange: (val: string) => void;
}

const RadioCtx = context<RadioContextValue>({
  value: () => "",
  onValueChange: () => {},
});

export interface RadioGroupProps {
  value: MaybeAccessor<string>;
  onValueChange?: (value: string) => void;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function RadioGroup(props: RadioGroupProps) {
  const ctxVal: RadioContextValue = {
    value: () => resolve(props.value),
    onValueChange: (v) => props.onValueChange?.(v),
  };

  return (
    <RadioCtx.Provider value={ctxVal}>
      <View testID={props.testID} class={cn("gap-2.5", props.class)}>
        {props.children}
      </View>
    </RadioCtx.Provider>
  );
}

export interface RadioGroupItemProps {
  value: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  class?: string;
  testID?: string;
}

export function RadioGroupItem(props: RadioGroupItemProps) {
  const ctx = RadioCtx();
  const selected = () => ctx.value() === props.value;

  return (
    <View
      testID={props.testID}
      role="radio"
      checked={selected()}
      onPress={() => {
        if (!props.disabled) ctx.onValueChange(props.value);
      }}
      class={cn(
        "flex-row items-center gap-2.5",
        props.disabled && "opacity-50",
        props.class,
      )}
    >
      <View
        class={cn(
          "size-4.5 items-center justify-center rounded-full border transition-all duration-150",
          selected()
            ? "border-zinc-900 dark:border-zinc-100"
            : "border-zinc-300 dark:border-zinc-700",
        )}
      >
        <If when={selected()}>
          <View class={cn("size-2.5 rounded-full", currentTheme().accentDot)} />
        </If>
      </View>
      <View class="gap-0.5">
        <If when={Boolean(props.label)}>
          <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {props.label}
          </Text>
        </If>
        <If when={Boolean(props.description)}>
          <Text class="text-xs text-zinc-500 dark:text-zinc-400">
            {props.description}
          </Text>
        </If>
      </View>
    </View>
  );
}
