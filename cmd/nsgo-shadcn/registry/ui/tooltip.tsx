import { View } from "nsgo";
import { Text } from "nsgo";
import type { JSX } from "nsgo";
import { Tooltip as BaseTooltip } from "nsgo/base";
import { cn } from "../lib/utils";

export interface TooltipProps {
  content: string;
  placement?: "top" | "bottom" | "left" | "right";
  delay?: number;
  class?: string;
  popupClass?: string;
  children?: JSX.Element;
}

export function Tooltip(props: TooltipProps) {
  return (
    <BaseTooltip
      trigger={props.children}
      placement={props.placement ?? "top"}
      delay={props.delay ?? 200}
      class={props.class}
      popupClass={cn(
        "rounded-md bg-zinc-900 px-2.5 py-1 shadow-md dark:bg-zinc-100",
        props.popupClass,
      )}
    >
      <Text class="text-xs font-medium text-zinc-50 dark:text-zinc-900">
        {props.content}
      </Text>
    </BaseTooltip>
  );
}

export function TooltipProvider(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function TooltipTrigger(props: { class?: string; children?: JSX.Element }) {
  return <View class={props.class}>{props.children}</View>;
}

export function TooltipContent(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("rounded-md bg-zinc-900 px-2.5 py-1.5 shadow-md dark:bg-zinc-100", props.class)}>
      <If when={Boolean(props.text)}>
        <Text class="text-xs font-medium text-zinc-50 dark:text-zinc-900">{props.text}</Text>
      </If>
      {props.children}
    </View>
  );
}
