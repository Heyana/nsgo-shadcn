import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface ToggleGroupCtxValue {
  isSelected: (val: string) => boolean;
  toggle: (val: string) => void;
  disabled: () => boolean;
  variant: "default" | "outline";
  size: "default" | "sm" | "lg";
  registerItem: (val: string, disabled: () => boolean) => void;
  focusedVal: () => string;
  setFocusedVal: (val: string) => void;
}

const ToggleGroupCtx = context<ToggleGroupCtxValue>({
  isSelected: () => false,
  toggle: () => {},
  disabled: () => false,
  variant: "outline",
  size: "default",
  registerItem: () => {},
  focusedVal: () => "",
  setFocusedVal: () => {},
});

export interface ToggleGroupProps {
  type?: "single" | "multiple";
  value?: MaybeAccessor<string | string[]>;
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  disabled?: MaybeAccessor<boolean>;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ToggleGroup(props: ToggleGroupProps) {
  const mode = props.type ?? "single";
  const internal = signal<string | string[]>(
    props.defaultValue ?? (mode === "multiple" ? [] : ""),
  );
  const focusedVal = signal("");
  const items: Array<{ value: string; disabled: () => boolean }> = [];
  const registerItem = (val: string, disabled: () => boolean) => {
    const existing = items.find((i) => i.value === val);
    if (existing) {
      existing.disabled = disabled;
    } else {
      items.push({ value: val, disabled });
    }
  };

  const current = () =>
    props.value !== undefined ? resolve(props.value) : internal();
  const isDisabled = () => Boolean(resolve(props.disabled));

  const isSelected = (val: string) => {
    const cur = current();
    return Array.isArray(cur) ? cur.includes(val) : cur === val;
  };
  const toggle = (val: string) => {
    if (isDisabled()) return;
    const cur = current();
    let next: string | string[];
    if (mode === "multiple") {
      const arr = Array.isArray(cur) ? cur : cur ? [cur] : [];
      next = arr.includes(val)
        ? arr.filter((x) => x !== val)
        : [...arr, val];
    } else {
      next = cur === val ? "" : val;
    }
    if (props.value === undefined) internal.set(next);
    props.onValueChange?.(next);
  };

  useRovingKeyboard({
    active: () => focusedVal() !== "" && !isDisabled(),
    count: () => items.length,
    index: () => items.findIndex((i) => i.value === focusedVal()),
    setIndex: (idx) => {
      const item = items[idx];
      if (item && !item.disabled()) focusedVal.set(item.value);
    },
    orientation: "horizontal",
    isDisabled: (idx) => Boolean(items[idx]?.disabled()),
    activateOnSpace: true,
    onActivate: (idx) => {
      const item = items[idx];
      if (item && !item.disabled()) toggle(item.value);
    },
  });

  return (
    <ToggleGroupCtx.Provider
      value={{
        isSelected,
        toggle,
        disabled: isDisabled,
        variant: props.variant ?? "outline",
        size: props.size ?? "default",
        registerItem,
        focusedVal,
        setFocusedVal: (val) => focusedVal.set(val),
      }}
    >
      <View
        testID={props.testID}
        role="group"
        accessibilityState={{ disabled: isDisabled() }}
        class={cn("flex-row items-center gap-1", props.class, props.className)}
      >
        {props.children}
      </View>
    </ToggleGroupCtx.Provider>
  );
}

export interface ToggleGroupItemProps {
  value: string;
  label?: string;
  disabled?: boolean;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ToggleGroupItem(props: ToggleGroupItemProps) {
  const ctx = ToggleGroupCtx();
  const active = () => ctx.isSelected(props.value);
  const isDisabled = () => ctx.disabled() || Boolean(props.disabled);
  ctx.registerItem(props.value, isDisabled);
  const sizeClass =
    ctx.size === "sm"
      ? "h-8 px-2.5"
      : ctx.size === "lg"
        ? "h-10 px-4"
        : "h-9 px-3";

  return (
    <View
      testID={props.testID}
      role="button"
      focusable={!isDisabled()}
      disabled={isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      accessibilityLabel={props.label ?? props.value}
      accessibilityState={{ pressed: active(), disabled: isDisabled() }}
      onFocus={() => ctx.setFocusedVal(props.value)}
      onBlur={() => {
        if (ctx.focusedVal() === props.value) ctx.setFocusedVal("");
      }}
      onPress={() => {
        if (!isDisabled()) ctx.toggle(props.value);
      }}
      class={cn(
        "flex-row items-center justify-center rounded-md transition-all duration-150 active:scale-[0.97]",
        sizeClass,
        ctx.variant === "outline" &&
          "border border-border",
        active()
          ? "bg-muted"
          : "bg-transparent hover:bg-muted/60",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text
          class={cn(
            "text-xs font-medium",
            active()
              ? "text-accent-foreground"
              : "text-muted-foreground",
          )}
        >
          {props.label}
        </Text>
      </If>
      {props.children}
    </View>
  );
}
