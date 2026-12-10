import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";

export type ItemVariant = "default" | "outline" | "muted";
export type ItemSize = "default" | "sm";
export type ItemMediaVariant = "default" | "icon" | "image";

const itemVariants = cva("w-full flex-row items-center gap-3 rounded-lg transition-colors", {
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border border-border bg-background",
      muted: "bg-muted/70",
    },
    size: {
      default: "p-4",
      sm: "px-3 py-2.5",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

const itemMediaVariants = cva("shrink-0 items-center justify-center", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-8 rounded-md border border-border bg-muted",
      image: "size-10 overflow-hidden rounded-md bg-muted",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function ItemGroup(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-2", props.class, props.className)}>{props.children}</View>;
}

export function ItemSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("h-px w-full bg-muted", props.class, props.className)} />;
}

export function Item(props: {
  variant?: ItemVariant;
  size?: ItemSize;
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role={props.onPress ? "button" : undefined}
      onPress={props.onPress}
      class={cn(
        itemVariants({ variant: props.variant ?? "default", size: props.size ?? "default" }),
        props.onPress && "hover:bg-muted/80",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function ItemMedia(props: {
  variant?: ItemMediaVariant;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View class={cn(itemMediaVariants({ variant: props.variant ?? "default" }), props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function ItemContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function ItemTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm font-medium text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function ItemDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function ItemActions(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-2", props.class, props.className)}>{props.children}</View>;
}

export function ItemHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full flex-row items-center justify-between gap-2", props.class, props.className)}>{props.children}</View>;
}

export function ItemFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full flex-row items-center justify-between gap-2 pt-1", props.class, props.className)}>{props.children}</View>;
}
