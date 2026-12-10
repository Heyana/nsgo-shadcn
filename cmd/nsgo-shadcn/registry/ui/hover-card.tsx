import { View } from "nsgo";
import type { JSX } from "nsgo";
import { HoverCard as BaseHoverCard } from "nsgo/base";
import { MotionSurface } from "../lib/motion";
import { cn } from "../lib/utils";

export interface HoverCardProps {
  trigger: JSX.Element;
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  openDelay?: number;
  closeDelay?: number;
  class?: string;
  children?: JSX.Element;
}

export function HoverCard(props: HoverCardProps) {
  return (
    <BaseHoverCard
      trigger={props.trigger}
      placement={props.placement ?? "bottom"}
      align={props.align ?? "center"}
      offset={8}
      openDelay={props.openDelay ?? 200}
      closeDelay={props.closeDelay ?? 150}
      popupClass={cn(
        "w-64 rounded-lg border border-zinc-200 bg-white p-4 shadow-md dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <MotionSurface preset="popover" class="gap-1.5">
        {props.children}
      </MotionSurface>
    </BaseHoverCard>
  );
}

export function HoverCardTrigger(props: { class?: string; children?: JSX.Element }) {
  return <View class={props.class}>{props.children}</View>;
}

export function HoverCardContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <MotionSurface
      preset="popover"
      class={cn("w-64 rounded-xl border border-zinc-200 bg-white p-4 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}
    >
      {props.children}
    </MotionSurface>
  );
}
