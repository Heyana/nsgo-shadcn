import { context, LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";

export type TabsListVariant = "default" | "line";

interface TabsContextValue {
  value: () => string;
  setValue: (v: string) => void;
  listVariant: () => TabsListVariant;
}

const TabsCtx = context<TabsContextValue>({
  value: () => "",
  setValue: () => {},
  listVariant: () => "default",
});

const tabsListVariants = cva("flex-row items-center gap-1", {
  variants: {
    variant: {
      default: "rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900",
      line: "border-b border-zinc-200 bg-transparent p-0 dark:border-zinc-800",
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
  testID?: string;
  children?: JSX.Element;
}

export function Tabs(props: TabsProps) {
  const internal = signal(props.defaultValue ?? "");
  const getValue = () =>
    props.value !== undefined ? resolve(props.value) : internal();
  const setValue = (next: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    if (props.value === undefined) internal.set(next);
    props.onValueChange?.(next);
  };

  return (
    <TabsCtx.Provider value={{ value: getValue, setValue, listVariant: () => "default" }}>
      <View testID={props.testID} class={cn("gap-3", props.class)}>
        {props.children}
      </View>
    </TabsCtx.Provider>
  );
}

export function TabsList(props: {
  variant?: TabsListVariant;
  class?: string;
  children?: JSX.Element;
}) {
  const parent = TabsCtx();
  const variant = props.variant ?? "default";
  return (
    <TabsCtx.Provider value={{ ...parent, listVariant: () => variant }}>
      <View class={cn(tabsListVariants({ variant }), props.class)}>
        {props.children}
      </View>
    </TabsCtx.Provider>
  );
}

export interface TabsTriggerProps {
  value: string;
  label?: string;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function TabsTrigger(props: TabsTriggerProps) {
  const ctx = TabsCtx();
  const active = () => ctx.value() === props.value;
  const isLine = () => ctx.listVariant() === "line";

  return (
    <View
      testID={props.testID}
      role="tab"
      onPress={() => ctx.setValue(props.value)}
      class={cn(
        "flex-1 items-center justify-center px-3 py-1.5 transition-all duration-150 active:scale-[0.98]",
        isLine()
          ? active()
            ? "border-b-2 border-zinc-950 dark:border-zinc-50"
            : "border-b-2 border-transparent hover:border-zinc-300 dark:hover:border-zinc-700"
          : active()
            ? "rounded-md bg-white shadow-xs dark:bg-zinc-800"
            : "rounded-md bg-transparent hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40",
        props.class,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text
          class={cn(
            "text-xs font-medium",
            active()
              ? "text-zinc-950 dark:text-zinc-50"
              : "text-zinc-500 dark:text-zinc-400",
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
  children?: JSX.Element;
}

export function TabsContent(props: TabsContentProps) {
  const ctx = TabsCtx();
  return (
    <If when={ctx.value() === props.value}>
      <View class={cn("w-full", props.class)}>{props.children}</View>
    </If>
  );
}
