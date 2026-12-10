import { View } from "nsgo";
import type { JSX } from "nsgo";
import { Tooltip as BaseTooltip } from "nsgo/base";
import { cn } from "../lib/utils";

export interface HoverCardProps {
  trigger: JSX.Element;
  placement?: "top" | "bottom" | "left" | "right";
  delay?: number;
  class?: string;
  children?: JSX.Element;
}

export function HoverCard(props: HoverCardProps) {
  return (
    <BaseTooltip
      trigger={props.trigger}
      placement={props.placement ?? "bottom"}
      delay={props.delay ?? 250}
      popupClass={cn(
        "w-64 rounded-xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <View class="gap-1.5">{props.children}</View>
    </BaseTooltip>
  );
}
