import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface, useSpringValue } from "../lib/motion";
import { cn } from "../lib/utils";

interface NavMenuContextValue {
  active: () => string;
  setActive: (id: string) => void;
}

const NavMenuCtx = context<NavMenuContextValue>({
  active: () => "",
  setActive: () => {},
});

export function NavigationMenu(props: {
  defaultValue?: string;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const active = signal(props.defaultValue ?? "");
  return (
    <NavMenuCtx.Provider value={{ active, setActive: (id) => active.set(id) }}>
      <View testID={props.testID} class={cn("relative gap-2", props.class)}>
        {props.children}
      </View>
    </NavMenuCtx.Provider>
  );
}

export function NavigationMenuList(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function NavigationMenuItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("relative", props.class)}>{props.children}</View>;
}

export function NavigationMenuTrigger(props: {
  value?: string;
  label?: string;
  onPress?: () => void;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = NavMenuCtx();
  const isOpen = () => Boolean(props.value) && ctx.active() === props.value;
  const spin = useSpringValue(() => (isOpen() ? 1 : 0), { stiffness: 380, damping: 28 });
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });
  return (
    <View
      testID={props.testID}
      role="button"
      onPress={() => {
        if (props.value) {
          ctx.setActive(isOpen() ? "" : props.value);
        }
        props.onPress?.();
      }}
      class={cn(
        "flex-row items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors",
        isOpen()
          ? "bg-zinc-100 dark:bg-zinc-800"
          : "hover:bg-zinc-100 dark:hover:bg-zinc-800/70",
        props.class,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
      <Icon name="chevron-down" size={13} tone="muted" rotate={rotate} />
    </View>
  );
}

export function NavigationMenuContent(props: {
  value?: string;
  class?: string;
  children?: JSX.Element;
}) {
  const ctx = NavMenuCtx();
  const visible = () => !props.value || ctx.active() === props.value;
  return (
    <If when={visible()}>
      <MotionSurface
        preset="panel"
        class={cn(
          "mt-1 rounded-xl border border-zinc-200 bg-white p-3 shadow-md dark:border-zinc-800 dark:bg-zinc-950",
          props.class,
        )}
      >
        {props.children}
      </MotionSurface>
    </If>
  );
}

export function NavigationMenuLink(props: {
  title?: string;
  description?: string;
  onPress?: () => void;
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role="button"
      onPress={props.onPress}
      class={cn("gap-0.5 rounded-md px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}
    >
      <If when={Boolean(props.title)}>
        <Text class="text-sm font-medium text-zinc-950 dark:text-zinc-50">{props.title}</Text>
      </If>
      <If when={Boolean(props.description)}>
        <Text class="text-xs text-zinc-500 dark:text-zinc-400">{props.description}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function NavigationMenuViewport(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class)}>{props.children}</View>;
}

export function NavigationMenuIndicator(props: { class?: string }) {
  return <View class={cn("h-0.5 w-4 self-center rounded-full bg-zinc-400 dark:bg-zinc-600", props.class)} />;
}
