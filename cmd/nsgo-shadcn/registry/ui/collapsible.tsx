import { context, LayoutAnimation, signal, View } from "nsgo";
import type { JSX } from "nsgo";
import { MotionSurface, usePresence } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface CollapsibleCtxValue {
  open: () => boolean;
  toggle: () => void;
}

const CollapsibleCtx = context<CollapsibleCtxValue>({
  open: () => false,
  toggle: () => {},
});

export interface CollapsibleProps {
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Collapsible(props: CollapsibleProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    const next = !isOpen();
    if (props.open === undefined) internal.set(next);
    props.onOpenChange?.(next);
  };

  return (
    <CollapsibleCtx.Provider value={{ open: isOpen, toggle }}>
      <View testID={props.testID} class={cn("w-full gap-2", props.class, props.className)}>
        {props.children}
      </View>
    </CollapsibleCtx.Provider>
  );
}

export function CollapsibleTrigger(props: { class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  const ctx = CollapsibleCtx();
  return (
    <View
      testID={props.testID}
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onPress={ctx.toggle}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function CollapsibleContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = CollapsibleCtx();
  const presence = usePresence(ctx.open, 130);
  return (
    <If when={presence.mounted()}>
      <MotionSurface open={presence.visible} preset="panel" class={cn("w-full", props.class, props.className)}>
        {props.children}
      </MotionSurface>
    </If>
  );
}
