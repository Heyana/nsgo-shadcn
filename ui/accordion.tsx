import { context, LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard, useSpringValue } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface AccordionCtxValue {
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  registerItem: (id: string) => void;
  focusedId: () => string;
  setFocusedId: (id: string) => void;
}

const AccordionCtx = context<AccordionCtxValue>({
  isOpen: () => false,
  toggle: () => {},
  registerItem: () => {},
  focusedId: () => "",
  setFocusedId: () => {},
});

const AccordionItemCtx = context<string>("");

export interface AccordionProps {
  type?: "single" | "multiple";
  collapsible?: boolean;
  value?: MaybeAccessor<string | string[]>;
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

function toList(val?: string | string[]): string[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

export function Accordion(props: AccordionProps) {
  const internal = signal<string[]>(toList(props.defaultValue));
  const focusedId = signal("");
  const items: string[] = [];
  const collapsible = props.collapsible ?? true;

  const registerItem = (id: string) => {
    if (!items.includes(id)) items.push(id);
  };

  const openIds = () =>
    props.value !== undefined ? toList(resolve(props.value)) : internal();

  const isOpen = (id: string) => openIds().includes(id);

  const toggle = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    const cur = openIds();
    let next: string[];
    if (props.type === "multiple") {
      next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    } else if (cur.includes(id)) {
      next = collapsible ? [] : cur;
    } else {
      next = [id];
    }
    if (props.value === undefined) internal.set(next);
    props.onValueChange?.(props.type === "multiple" ? next : (next[0] ?? ""));
  };

  useRovingKeyboard({
    active: () => focusedId() !== "",
    count: () => items.length,
    index: () => items.indexOf(focusedId()),
    setIndex: (idx) => {
      const id = items[idx];
      if (id !== undefined) focusedId.set(id);
    },
    orientation: "vertical",
    activateOnSpace: true,
    onActivate: (idx) => {
      const id = items[idx];
      if (id !== undefined) toggle(id);
    },
  });

  return (
    <AccordionCtx.Provider
      value={{
        isOpen,
        toggle,
        registerItem,
        focusedId,
        setFocusedId: (id) => focusedId.set(id),
      }}
    >
      <View testID={props.testID} class={cn("w-full", props.class, props.className)}>
        {props.children}
      </View>
    </AccordionCtx.Provider>
  );
}

export function AccordionItem(props: { value: string; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = AccordionCtx();
  ctx.registerItem(props.value);
  return (
    <AccordionItemCtx.Provider value={props.value}>
      <View class={cn("border-b border-border", props.class, props.className)}>
        {props.children}
      </View>
    </AccordionItemCtx.Provider>
  );
}

export function AccordionTrigger(props: {
  title?: string;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = AccordionCtx();
  const id = AccordionItemCtx();
  const open = () => ctx.isOpen(id);
  const chevronSpin = useSpringValue(() => (open() ? 1 : 0), { stiffness: 380, damping: 28 });
  const rotate = chevronSpin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

  return (
    <View
      testID={props.testID}
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: open() }}
      onFocus={() => ctx.setFocusedId(id)}
      onBlur={() => {
        if (ctx.focusedId() === id) ctx.setFocusedId("");
      }}
      onPress={() => ctx.toggle(id)}
      class={cn(
        "flex-row items-center justify-between py-3.5 transition-colors hover:opacity-80",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.title)}>
        <Text class="text-sm font-medium text-foreground">
          {props.title}
        </Text>
      </If>
      {props.children}
      <Icon name="chevron-down" size={14} tone="muted" rotate={rotate} />
    </View>
  );
}

export function AccordionContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = AccordionCtx();
  const id = AccordionItemCtx();
  const presence = usePresence(() => ctx.isOpen(id), 130);
  return (
    <If when={presence.mounted()}>
      <MotionSurface open={presence.visible} preset="panel" class={cn("pb-4 pt-0.5", props.class, props.className)}>
        {props.children}
      </MotionSurface>
    </If>
  );
}
