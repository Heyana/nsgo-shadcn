import { context, Overlay, signal, Text, View } from "nsgo";
import type { Align, JSX, Placement, YNode } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
import { MotionSurface, usePresence } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface PopoverContextValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
  testID?: string;
}

const PopoverCtx = context<PopoverContextValue>({
  open: () => false,
  setOpen: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
});

export interface PopoverProps {
  trigger?: JSX.Element;
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Popover(props: PopoverProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const triggerNode = signal<YNode | null>(null);
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const setOpen = (v: boolean) => {
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };

  const ctxValue: PopoverContextValue = {
    open: isOpen,
    setOpen,
    triggerNode,
    setTriggerNode: (n) => triggerNode.set(n),
    testID: props.testID,
  };

  // Compositional mode: <Popover><PopoverTrigger /><PopoverContent /></Popover>
  if (props.trigger === undefined) {
    return (
      <PopoverCtx.Provider value={ctxValue}>
        <View testID={props.testID} class={cn("relative", props.class, props.className)}>
          {props.children}
        </View>
      </PopoverCtx.Provider>
    );
  }

  const presence = usePresence(isOpen, 130);

  return (
    <PopoverCtx.Provider value={ctxValue}>
      <BasePopover
        testID={props.testID}
        open={presence.mounted()}
        onPress
        placement={props.placement ?? "bottom"}
        align={props.align ?? "center"}
        offset={6}
        closeOnPressOutside
        closeOnEscape
        onOpenChange={(e) => setOpen(e.open)}
        popupClass={cn(
          "w-72 rounded-lg border border-border bg-popover p-4 shadow-md",
          props.class,
          props.className,
        )}
        trigger={props.trigger}
      >
        <MotionSurface open={presence.visible} preset="popover" class="w-full gap-2.5">
          <If when={Boolean(props.title)}>
            <Text class="text-sm font-semibold text-popover-foreground">
              {props.title}
            </Text>
          </If>
          {props.children}
        </MotionSurface>
      </BasePopover>
    </PopoverCtx.Provider>
  );
}

export function PopoverTrigger(props: {
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = PopoverCtx();
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(!ctx.open());
      }}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function PopoverAnchor(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View class={cn(props.class, props.className)}>{props.children}</View>;
}

export function PopoverContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = PopoverCtx();
  const presence = usePresence(ctx.open, 130);
  return (
    <If when={presence.mounted()}>
      <Overlay
        anchor={ctx.triggerNode()}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "center"}
        offset={props.sideOffset ?? 6}
        onPressOutside={() => ctx.setOpen(false)}
        onCancel={() => ctx.setOpen(false)}
      >
        <MotionSurface
          open={presence.visible}
          preset="popover"
          role="dialog"
          class={cn(
            "w-72 gap-2 rounded-xl border border-border bg-popover p-4 shadow-md",
            props.class,
            props.className,
          )}
        >
          {props.children}
        </MotionSurface>
      </Overlay>
    </If>
  );
}

export function PopoverHeader(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class, props.className)}>{props.children}</View>;
}

export function PopoverTitle(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm font-semibold text-popover-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function PopoverDescription(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}
