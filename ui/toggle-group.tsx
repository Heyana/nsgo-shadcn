import { context, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

interface ToggleGroupCtxValue {
  isSelected: (val: string) => boolean;
  toggle: (val: string) => void;
  variant: "default" | "outline";
  size: "default" | "sm" | "lg";
}

const ToggleGroupCtx = context<ToggleGroupCtxValue>({
  isSelected: () => false,
  toggle: () => {},
  variant: "outline",
  size: "default",
});

export interface ToggleGroupProps {
  type?: "single" | "multiple";
  value: MaybeAccessor<string | string[]>;
  onValueChange?: (value: string | string[]) => void;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ToggleGroup(props: ToggleGroupProps) {
  const mode = props.type ?? "single";
  const isSelected = (val: string) => {
    const cur = resolve(props.value);
    return Array.isArray(cur) ? cur.includes(val) : cur === val;
  };
  const toggle = (val: string) => {
    const cur = resolve(props.value);
    if (mode === "multiple") {
      const arr = Array.isArray(cur) ? cur : cur ? [cur] : [];
      const next = arr.includes(val)
        ? arr.filter((x) => x !== val)
        : [...arr, val];
      props.onValueChange?.(next);
    } else {
      props.onValueChange?.(cur === val ? "" : val);
    }
  };

  return (
    <ToggleGroupCtx.Provider
      value={{
        isSelected,
        toggle,
        variant: props.variant ?? "outline",
        size: props.size ?? "default",
      }}
    >
      <View
        testID={props.testID}
        class={cn("flex-row items-center gap-1", props.class)}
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
  testID?: string;
  children?: JSX.Element;
}

export function ToggleGroupItem(props: ToggleGroupItemProps) {
  const ctx = ToggleGroupCtx();
  const active = () => ctx.isSelected(props.value);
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
      onPress={() => {
        if (!props.disabled) ctx.toggle(props.value);
      }}
      class={cn(
        "flex-row items-center justify-center rounded-md transition-all duration-150 active:scale-[0.97]",
        sizeClass,
        ctx.variant === "outline" &&
          "border border-zinc-200 dark:border-zinc-800",
        active()
          ? "bg-zinc-200 dark:bg-zinc-800"
          : "bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800/60",
        props.disabled && "opacity-50",
        props.class,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text
          class={cn(
            "text-xs font-medium",
            active()
              ? "text-zinc-950 dark:text-zinc-50"
              : "text-zinc-600 dark:text-zinc-400",
          )}
        >
          {props.label}
        </Text>
      </If>
      {props.children}
    </View>
  );
}
