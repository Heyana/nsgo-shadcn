import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon, type IconName } from "../lib/icons";
import { cn, cva } from "../lib/utils";

export type MarkerVariant = "default" | "border" | "separator";

export const markerVariants = cva("flex-row items-center justify-center gap-2 py-1", {
  variants: {
    variant: {
      default: "self-center",
      border: "self-center rounded-full border border-border bg-background px-3 py-1",
      separator: "w-full gap-3",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function Marker(props: { variant?: MarkerVariant; class?: string;
  className?: string; children?: JSX.Element }) {
  const variant = props.variant ?? "default";
  return (
    <View class={cn(markerVariants({ variant }), props.class, props.className)}>
      <If when={variant === "separator"}>
        <View class="h-px flex-1 bg-border" />
      </If>
      {props.children}
      <If when={variant === "separator"}>
        <View class="h-px flex-1 bg-border" />
      </If>
    </View>
  );
}

export function MarkerIcon(props: { icon?: IconName; symbol?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  if (props.icon) {
    return <Icon name={props.icon} size={12} tone="muted" class={cn(props.class, props.className)} />;
  }
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.symbol}
      {props.children}
    </Text>
  );
}

export function MarkerContent(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs font-medium text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}
