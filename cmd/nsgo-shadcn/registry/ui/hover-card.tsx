import { context, Overlay, signal, View } from "nsgo";
import type { Align, JSX, Placement, YNode } from "nsgo";
import { HoverCard as BaseHoverCard } from "nsgo/base";
import { MotionSurface, usePresence } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface HoverCardCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  scheduleOpen: () => void;
  scheduleClose: () => void;
  cancelClose: () => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
}

const HoverCardCtx = context<HoverCardCtxValue>({
  open: () => false,
  setOpen: () => {},
  scheduleOpen: () => {},
  scheduleClose: () => {},
  cancelClose: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
});

export interface HoverCardProps {
  trigger?: JSX.Element;
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  openDelay?: number;
  closeDelay?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function HoverCard(props: HoverCardProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const triggerNode = signal<YNode | null>(null);
  const openDelay = props.openDelay ?? 200;
  const closeDelay = props.closeDelay ?? 200;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const clearTimer = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  };
  const setOpen = (v: boolean) => {
    clearTimer();
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };
  const scheduleOpen = () => {
    clearTimer();
    if (openDelay <= 0) {
      setOpen(true);
      return;
    }
    timer = setTimeout(() => {
      timer = null;
      setOpen(true);
    }, openDelay);
  };
  const scheduleClose = () => {
    clearTimer();
    if (closeDelay <= 0) {
      setOpen(false);
      return;
    }
    timer = setTimeout(() => {
      timer = null;
      setOpen(false);
    }, closeDelay);
  };
  const cancelClose = () => {
    clearTimer();
  };

  if (props.trigger === undefined) {
    return (
      <HoverCardCtx.Provider
        value={{
          open: isOpen,
          setOpen,
          scheduleOpen,
          scheduleClose,
          cancelClose,
          triggerNode,
          setTriggerNode: (n) => triggerNode.set(n),
        }}
      >
        <View class={cn("relative", props.class, props.className)}>
          {props.children}
        </View>
      </HoverCardCtx.Provider>
    );
  }

  return (
    <HoverCardCtx.Provider
      value={{
        open: isOpen,
        setOpen,
        scheduleOpen,
        scheduleClose,
        cancelClose,
        triggerNode,
        setTriggerNode: (n) => triggerNode.set(n),
      }}
    >
      <BaseHoverCard
        trigger={props.trigger}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "center"}
        offset={8}
        openDelay={openDelay}
        closeDelay={closeDelay}
        popupClass={cn(
          "w-64 rounded-lg border border-border bg-popover p-4 shadow-md",
          props.class,
          props.className,
        )}
      >
        <MotionSurface preset="popover" class="gap-1.5">
          {props.children}
        </MotionSurface>
      </BaseHoverCard>
    </HoverCardCtx.Provider>
  );
}

export function HoverCardTrigger(props: { class?: string; className?: string; children?: JSX.Element }) {
  const ctx = HoverCardCtx();
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onMouseEnter={ctx.scheduleOpen}
      onMouseLeave={ctx.scheduleClose}
      onFocus={() => ctx.setOpen(true)}
      onBlur={ctx.scheduleClose}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function HoverCardContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = HoverCardCtx();
  const presence = usePresence(ctx.open, 140);
  return (
    <If when={presence.mounted()}>
      <Overlay
        anchor={ctx.triggerNode()}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "center"}
        offset={props.sideOffset ?? 8}
        onPressOutside={() => ctx.setOpen(false)}
        onCancel={() => ctx.setOpen(false)}
      >
        <MotionSurface
          open={presence.visible}
          preset="popover"
          onMouseEnter={ctx.cancelClose}
          onMouseLeave={ctx.scheduleClose}
          class={cn(
            "w-64 rounded-xl border border-border bg-popover p-4 shadow-md",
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
