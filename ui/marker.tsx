import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon, type IconName } from "../lib/icons";
import { cn, cva } from "../lib/utils";

export type MarkerVariant = "default" | "border" | "separator";

const markerVariants = cva("flex-row items-center justify-center gap-2 py-1", {
  variants: {
    variant: {
      default: "self-center",
      border: "self-center rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-800 dark:bg-zinc-950",
      separator: "w-full gap-3",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function Marker(props: { variant?: MarkerVariant; class?: string; children?: JSX.Element }) {
  const variant = props.variant ?? "default";
  return (
    <View class={cn(markerVariants({ variant }), props.class)}>
      <If when={variant === "separator"}>
        <View class="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      </If>
      {props.children}
      <If when={variant === "separator"}>
        <View class="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      </If>
    </View>
  );
}

export function MarkerIcon(props: { icon?: IconName; symbol?: string; class?: string; children?: JSX.Element }) {
  if (props.icon) {
    return <Icon name={props.icon} size={12} tone="muted" class={props.class} />;
  }
  return (
    <Text class={cn("text-xs text-zinc-400 dark:text-zinc-500", props.class)}>
      {props.symbol}
      {props.children}
    </Text>
  );
}

export function MarkerContent(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs font-medium text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}
