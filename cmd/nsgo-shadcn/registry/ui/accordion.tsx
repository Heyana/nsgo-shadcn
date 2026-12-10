import { context, LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface, useSpringValue } from "../lib/motion";
import { cn } from "../lib/utils";

interface AccordionCtxValue {
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
}

const AccordionCtx = context<AccordionCtxValue>({
  isOpen: () => false,
  toggle: () => {},
});

const AccordionItemCtx = context<string>("");

export interface AccordionProps {
  type?: "single" | "multiple";
  defaultValue?: string | string[];
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Accordion(props: AccordionProps) {
  const init = Array.isArray(props.defaultValue)
    ? props.defaultValue
    : props.defaultValue
      ? [props.defaultValue]
      : [];
  const openIds = signal<string[]>(init);

  const isOpen = (id: string) => openIds().includes(id);
  const toggle = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    if (props.type === "multiple") {
      openIds.update((list) =>
        list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      );
    } else {
      openIds.update((list) => (list.includes(id) ? [] : [id]));
    }
  };

  return (
    <AccordionCtx.Provider value={{ isOpen, toggle }}>
      <View testID={props.testID} class={cn("w-full", props.class)}>
        {props.children}
      </View>
    </AccordionCtx.Provider>
  );
}

export function AccordionItem(props: { value: string; class?: string; children?: JSX.Element }) {
  return (
    <AccordionItemCtx.Provider value={props.value}>
      <View class={cn("border-b border-zinc-200 dark:border-zinc-800", props.class)}>
        {props.children}
      </View>
    </AccordionItemCtx.Provider>
  );
}

export function AccordionTrigger(props: { title: string; class?: string; testID?: string }) {
  const ctx = AccordionCtx();
  const id = AccordionItemCtx();
  const open = () => ctx.isOpen(id);
  const chevronSpin = useSpringValue(() => (open() ? 1 : 0), { stiffness: 380, damping: 28 });
  const rotate = chevronSpin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

  return (
    <View
      testID={props.testID}
      role="button"
      onPress={() => ctx.toggle(id)}
      class={cn(
        "flex-row items-center justify-between py-3.5 transition-colors hover:opacity-80",
        props.class,
      )}
    >
      <Text class="text-sm font-medium text-zinc-950 dark:text-zinc-50">
        {props.title}
      </Text>
      <Icon name="chevron-down" size={14} tone="muted" rotate={rotate} />
    </View>
  );
}

export function AccordionContent(props: { class?: string; children?: JSX.Element }) {
  const ctx = AccordionCtx();
  const id = AccordionItemCtx();
  return (
    <If when={ctx.isOpen(id)}>
      <MotionSurface preset="panel" class={cn("pb-4", props.class)}>
        {props.children}
      </MotionSurface>
    </If>
  );
}
