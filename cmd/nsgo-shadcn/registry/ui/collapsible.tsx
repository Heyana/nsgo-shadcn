import { context, LayoutAnimation, signal, View } from "nsgo";
import type { JSX } from "nsgo";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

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
      <View testID={props.testID} class={cn("w-full gap-2", props.class)}>
        {props.children}
      </View>
    </CollapsibleCtx.Provider>
  );
}

export function CollapsibleTrigger(props: { class?: string; testID?: string; children?: JSX.Element }) {
  const ctx = CollapsibleCtx();
  return (
    <View testID={props.testID} onPress={ctx.toggle} class={props.class}>
      {props.children}
    </View>
  );
}

export function CollapsibleContent(props: { class?: string; children?: JSX.Element }) {
  const ctx = CollapsibleCtx();
  return (
    <If when={ctx.open()}>
      <MotionSurface preset="panel" class={cn("w-full", props.class)}>
        {props.children}
      </MotionSurface>
    </If>
  );
}
