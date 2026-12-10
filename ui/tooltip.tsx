import { context, Overlay, signal, Text, View } from "nsgo";
import type { Align, JSX, Placement, YNode } from "nsgo";
import { Tooltip as BaseTooltip } from "nsgo/base";
import { MotionSurface, usePresence } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

interface TooltipProviderCtxValue {
  delayDuration: number;
}

const TooltipProviderCtx = context<TooltipProviderCtxValue>({
  delayDuration: 200,
});

interface TooltipCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  scheduleOpen: () => void;
  scheduleClose: () => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
}

const TooltipCtx = context<TooltipCtxValue>({
  open: () => false,
  setOpen: () => {},
  scheduleOpen: () => {},
  scheduleClose: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
});

export interface TooltipProps {
  content?: string;
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: "top" | "bottom" | "left" | "right";
  delay?: number;
  delayDuration?: number;
  class?: string;
  className?: string;
  popupClass?: string;
  children?: JSX.Element;
}

export function Tooltip(props: TooltipProps) {
  const provider = TooltipProviderCtx();
  const internal = signal(Boolean(props.defaultOpen));
  const triggerNode = signal<YNode | null>(null);
  const openDelay = props.delay ?? props.delayDuration ?? provider.delayDuration;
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
    timer = setTimeout(() => {
      timer = null;
      setOpen(false);
    }, 80);
  };

  if (props.content === undefined) {
    return (
      <TooltipCtx.Provider
        value={{
          open: isOpen,
          setOpen,
          scheduleOpen,
          scheduleClose,
          triggerNode,
          setTriggerNode: (n) => triggerNode.set(n),
        }}
      >
        <View class={cn("relative", props.class, props.className)}>
          {props.children}
        </View>
      </TooltipCtx.Provider>
    );
  }

  return (
    <TooltipCtx.Provider
      value={{
        open: isOpen,
        setOpen,
        scheduleOpen,
        scheduleClose,
        triggerNode,
        setTriggerNode: (n) => triggerNode.set(n),
      }}
    >
      <BaseTooltip
        trigger={props.children}
        placement={props.placement ?? "top"}
        delay={openDelay}
        class={cn(props.class, props.className)}
        popupClass={cn(
          "rounded-md px-2.5 py-1 shadow-md",
          currentTheme().primaryBg,
          props.popupClass,
        )}
      >
        <Text class={cn("text-xs font-medium", currentTheme().primaryText)}>
          {props.content}
        </Text>
      </BaseTooltip>
    </TooltipCtx.Provider>
  );
}

export function TooltipProvider(props: { delayDuration?: number; children?: JSX.Element }) {
  return (
    <TooltipProviderCtx.Provider value={{ delayDuration: props.delayDuration ?? 200 }}>
      {props.children}
    </TooltipProviderCtx.Provider>
  );
}

export function TooltipTrigger(props: { class?: string; className?: string; children?: JSX.Element }) {
  const ctx = TooltipCtx();
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onMouseEnter={ctx.scheduleOpen}
      onMouseLeave={ctx.scheduleClose}
      onFocus={() => ctx.setOpen(true)}
      onBlur={() => ctx.setOpen(false)}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function TooltipContent(props: {
  text?: string;
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = TooltipCtx();
  const presence = usePresence(ctx.open, 130);
  return (
    <If when={presence.mounted()}>
      <Overlay
        anchor={ctx.triggerNode()}
        placement={props.placement ?? "top"}
        align={props.align ?? "center"}
        offset={props.sideOffset ?? 6}
        pointerEvents="none"
        onCancel={() => ctx.setOpen(false)}
      >
        <MotionSurface
          open={presence.visible}
          preset="popover"
          role="status"
          class={cn("rounded-md px-2.5 py-1.5 shadow-md", currentTheme().primaryBg, props.class, props.className)}
        >
          <If when={Boolean(props.text)}>
            <Text class={cn("text-xs font-medium", currentTheme().primaryText)}>{props.text}</Text>
          </If>
          {props.children}
        </MotionSurface>
      </Overlay>
    </If>
  );
}
