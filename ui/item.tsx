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
      outline: "border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
      muted: "bg-zinc-100/70 dark:bg-zinc-900/70",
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
      icon: "size-8 rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900",
      image: "size-10 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function ItemGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-2", props.class)}>{props.children}</View>;
}

export function ItemSeparator(props: { class?: string }) {
  return <View class={cn("h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function Item(props: {
  variant?: ItemVariant;
  size?: ItemSize;
  onPress?: () => void;
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role={props.onPress ? "button" : undefined}
      onPress={props.onPress}
      class={cn(
        itemVariants({ variant: props.variant ?? "default", size: props.size ?? "default" }),
        props.onPress && "hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function ItemMedia(props: {
  variant?: ItemMediaVariant;
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View class={cn(itemMediaVariants({ variant: props.variant ?? "default" }), props.class)}>
      {props.children}
    </View>
  );
}

export function ItemContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-0.5", props.class)}>{props.children}</View>;
}

export function ItemTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm font-medium text-zinc-950 dark:text-zinc-50", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function ItemDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function ItemActions(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-2", props.class)}>{props.children}</View>;
}

export function ItemHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full flex-row items-center justify-between gap-2", props.class)}>{props.children}</View>;
}

export function ItemFooter(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full flex-row items-center justify-between gap-2 pt-1", props.class)}>{props.children}</View>;
}
