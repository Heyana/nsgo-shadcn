import { context, LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { useRovingKeyboard } from "../lib/motion";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export type TabsListVariant = "default" | "line";

interface TabsContextValue {
  value: () => string;
  setValue: (v: string) => void;
  listVariant: () => TabsListVariant;
  registerTab: (val: string, disabled: () => boolean) => void;
  setFocused: (focused: boolean) => void;
}

const TabsCtx = context<TabsContextValue>({
  value: () => "",
  setValue: () => {},
  listVariant: () => "default",
  registerTab: () => {},
  setFocused: () => {},
});

export const tabsListVariants = cva("flex-row items-center gap-1", {
  variants: {
    variant: {
      default: "rounded-lg bg-muted p-1",
      line: "border-b border-border bg-transparent p-0",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface TabsProps {
  defaultValue?: string;
  value?: MaybeAccessor<string>;
  onValueChange?: (value: string) => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Tabs(props: TabsProps) {
  const internal = signal(props.defaultValue ?? "");
  const focused = signal(false);
  const tabs: Array<{ value: string; disabled: () => boolean }> = [];
  const registerTab = (val: string, disabled: () => boolean) => {
    const existing = tabs.find((t) => t.value === val);
    if (existing) {
      existing.disabled = disabled;
    } else {
      tabs.push({ value: val, disabled });
    }
  };
  const getValue = () =>
    props.value !== undefined ? resolve(props.value) : internal();
  const setValue = (next: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    if (props.value === undefined) internal.set(next);
    props.onValueChange?.(next);
  };

  useRovingKeyboard({
    active: focused,
    count: () => tabs.length,
    index: () => tabs.findIndex((t) => t.value === getValue()),
    setIndex: (i) => {
      const tab = tabs[i];
      if (tab && !tab.disabled()) setValue(tab.value);
    },
    orientation: "horizontal",
    isDisabled: (i) => Boolean(tabs[i]?.disabled()),
  });

  return (
    <TabsCtx.Provider value={{ value: getValue, setValue, listVariant: () => "default", registerTab, setFocused: (v) => focused.set(v) }}>
      <View testID={props.testID} class={cn("gap-3", props.class, props.className)}>
        {props.children}
      </View>
    </TabsCtx.Provider>
  );
}

export function TabsList(props: {
  variant?: TabsListVariant;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const parent = TabsCtx();
  const variant = props.variant ?? "default";
  return (
    <TabsCtx.Provider value={{ ...parent, listVariant: () => variant }}>
      <View role="tablist" class={cn(tabsListVariants({ variant }), props.class, props.className)}>
        {props.children}
      </View>
    </TabsCtx.Provider>
  );
}

export interface TabsTriggerProps {
  value: string;
  label?: string;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function TabsTrigger(props: TabsTriggerProps) {
  const ctx = TabsCtx();
  const active = () => ctx.value() === props.value;
  const isLine = () => ctx.listVariant() === "line";
  const isDisabled = () => Boolean(resolve(props.disabled));
  ctx.registerTab(props.value, isDisabled);

  return (
    <View
      testID={props.testID}
      role="tab"
      focusable={!isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      disabled={isDisabled()}
      selected={active()}
      accessibilityState={{ selected: active(), disabled: isDisabled() }}
      onFocus={() => ctx.setFocused(true)}
      onBlur={() => ctx.setFocused(false)}
      onPress={() => {
        if (!isDisabled()) ctx.setValue(props.value);
      }}
      class={cn(
        "flex-1 items-center justify-center px-3 py-1.5 transition-all duration-150 active:scale-[0.98]",
        isLine()
          ? active()
            ? "border-b-2 border-foreground"
            : "border-b-2 border-transparent hover:border-border"
          : active()
            ? "rounded-md bg-background shadow-xs"
            : "rounded-md bg-transparent hover:bg-muted/50",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text
          class={cn(
            "text-xs font-medium",
            active() ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {props.label}
        </Text>
      </If>
      {props.children}
    </View>
  );
}

export interface TabsContentProps {
  value: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function TabsContent(props: TabsContentProps) {
  const ctx = TabsCtx();
  return (
    <If when={ctx.value() === props.value}>
      <View class={cn("w-full", props.class, props.className)}>{props.children}</View>
    </If>
  );
}
