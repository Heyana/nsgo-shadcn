import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard, useSpringValue } from "../lib/motion";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface NavMenuContextValue {
  active: () => string;
  setActive: (id: string) => void;
  registerTrigger: (id: string) => void;
  setFocused: (focused: boolean) => void;
}

const NavMenuCtx = context<NavMenuContextValue>({
  active: () => "",
  setActive: () => {},
  registerTrigger: () => {},
  setFocused: () => {},
});

export const navigationMenuTriggerStyle = cva(
  "flex-row items-center gap-1.5 rounded-md bg-background px-3 py-1.5 transition-colors hover:bg-muted",
);

export function NavigationMenu(props: {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const internal = signal(props.defaultValue ?? "");
  const focused = signal(false);
  const triggers: string[] = [];
  const registerTrigger = (id: string) => {
    if (id && !triggers.includes(id)) triggers.push(id);
  };
  const active = () =>
    props.value !== undefined ? resolve(props.value) : internal();
  const setActive = (id: string) => {
    if (props.value === undefined) internal.set(id);
    props.onValueChange?.(id);
  };

  useRovingKeyboard({
    active: () => focused() || active() !== "",
    count: () => triggers.length,
    index: () => triggers.indexOf(active()),
    setIndex: (idx) => {
      const id = triggers[idx];
      if (id !== undefined) setActive(id);
    },
    orientation: "horizontal",
    onEscape: () => setActive(""),
  });

  return (
    <NavMenuCtx.Provider
      value={{
        active,
        setActive,
        registerTrigger,
        setFocused: (v) => focused.set(v),
      }}
    >
      <View testID={props.testID} role="navigation" class={cn("relative gap-2", props.class, props.className)}>
        {props.children}
      </View>
    </NavMenuCtx.Provider>
  );
}

export function NavigationMenuList(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1 rounded-lg border border-border bg-background p-1", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function NavigationMenuItem(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("relative", props.class, props.className)}>{props.children}</View>;
}

export function NavigationMenuTrigger(props: {
  value?: string;
  label?: string;
  onPress?: () => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = NavMenuCtx();
  if (props.value) ctx.registerTrigger(props.value);
  const isOpen = () => Boolean(props.value) && ctx.active() === props.value;
  const spin = useSpringValue(() => (isOpen() ? 1 : 0), { stiffness: 380, damping: 28 });
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });
  return (
    <View
      testID={props.testID}
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: isOpen() }}
      onFocus={() => ctx.setFocused(true)}
      onBlur={() => ctx.setFocused(false)}
      onPress={() => {
        if (props.value) {
          ctx.setActive(isOpen() ? "" : props.value);
        }
        props.onPress?.();
      }}
      class={cn(
        navigationMenuTriggerStyle(),
        isOpen() && "bg-muted",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-sm font-medium text-foreground">{props.label}</Text>
      </If>
      {props.children}
      <Icon name="chevron-down" size={13} tone="muted" rotate={rotate} />
    </View>
  );
}

export function NavigationMenuContent(props: {
  value?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = NavMenuCtx();
  const visible = () => !props.value || ctx.active() === props.value;
  const presence = usePresence(visible, 130);
  return (
    <If when={presence.mounted()}>
      <MotionSurface
        open={presence.visible}
        preset="panel"
        class={cn(
          "mt-1 rounded-xl border border-border bg-popover p-3 shadow-md",
          props.class,
          props.className,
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
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role="link"
      focusable
      focusVisibleStyle={focusRingStyle()}
      onPress={props.onPress}
      class={cn("gap-0.5 rounded-md px-3 py-2 hover:bg-muted", props.class, props.className)}
    >
      <If when={Boolean(props.title)}>
        <Text class="text-sm font-medium text-popover-foreground">{props.title}</Text>
      </If>
      <If when={Boolean(props.description)}>
        <Text class="text-xs text-muted-foreground">{props.description}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function NavigationMenuViewport(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class, props.className)}>{props.children}</View>;
}

export function NavigationMenuIndicator(props: { class?: string; className?: string }) {
  return <View class={cn("h-0.5 w-4 self-center rounded-full bg-muted-foreground", props.class, props.className)} />;
}
