import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

interface RadioContextValue {
  value: () => string;
  onValueChange: (val: string) => void;
  disabled: () => boolean;
  registerItem: (val: string, disabled: () => boolean) => void;
  setFocused: (focused: boolean) => void;
}

const RadioCtx = context<RadioContextValue>({
  value: () => "",
  onValueChange: () => {},
  disabled: () => false,
  registerItem: () => {},
  setFocused: () => {},
});

export interface RadioGroupProps {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function RadioGroup(props: RadioGroupProps) {
  const internal = signal(props.defaultValue ?? "");
  const focused = signal(false);
  const items: Array<{ value: string; disabled: () => boolean }> = [];
  const registerItem = (val: string, disabled: () => boolean) => {
    const existing = items.find((it) => it.value === val);
    if (existing) {
      existing.disabled = disabled;
    } else {
      items.push({ value: val, disabled });
    }
  };
  const current = () =>
    props.value !== undefined ? resolve(props.value) : internal();
  const isDisabled = () => Boolean(resolve(props.disabled));
  const onValueChange = (v: string) => {
    if (isDisabled()) return;
    if (props.value === undefined) internal.set(v);
    props.onValueChange?.(v);
  };

  useRovingKeyboard({
    active: focused,
    count: () => items.length,
    index: () => items.findIndex((it) => it.value === current()),
    setIndex: (i) => {
      const item = items[i];
      if (item && !item.disabled()) onValueChange(item.value);
    },
    orientation: "both",
    isDisabled: (i) => isDisabled() || Boolean(items[i]?.disabled()),
  });

  const ctxVal: RadioContextValue = {
    value: current,
    onValueChange,
    disabled: isDisabled,
    registerItem,
    setFocused: (v) => focused.set(v),
  };

  return (
    <RadioCtx.Provider value={ctxVal}>
      <View
        testID={props.testID}
        role="radiogroup"
        accessibilityState={{ disabled: isDisabled() }}
        class={cn("gap-2.5", props.class, props.className)}
      >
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
  className?: string;
  testID?: string;
}

export function RadioGroupItem(props: RadioGroupItemProps) {
  const ctx = RadioCtx();
  const selected = () => ctx.value() === props.value;
  const isDisabled = () => ctx.disabled() || Boolean(props.disabled);
  ctx.registerItem(props.value, isDisabled);

  return (
    <View
      testID={props.testID}
      role="radio"
      focusable={!isDisabled()}
      disabled={isDisabled()}
      checked={selected()}
      focusVisibleStyle={focusRingStyle()}
      accessibilityLabel={props.label ?? props.value}
      accessibilityState={{ checked: selected(), disabled: isDisabled() }}
      onFocus={() => ctx.setFocused(true)}
      onBlur={() => ctx.setFocused(false)}
      onPress={() => {
        if (!isDisabled()) ctx.onValueChange(props.value);
      }}
      class={cn(
        "flex-row items-center gap-2.5",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      <View
        class={cn(
          "size-4.5 items-center justify-center rounded-full border transition-all duration-150",
          selected()
            ? "border-primary"
            : "border-input",
        )}
      >
        <If when={selected()}>
          <View class={cn("size-2.5 rounded-full", currentTheme().accentDot)} />
        </If>
      </View>
      <View class="gap-0.5">
        <If when={Boolean(props.label)}>
          <Text class="text-sm font-medium text-foreground">
            {props.label}
          </Text>
        </If>
        <If when={Boolean(props.description)}>
          <Text class="text-xs text-muted-foreground">
            {props.description}
          </Text>
        </If>
      </View>
    </View>
  );
}
