import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export type BubbleVariant =
  | "default"
  | "secondary"
  | "muted"
  | "outline"
  | "ghost"
  | "tinted"
  | "destructive";

const bubbleVariants = cva("max-w-[82%] rounded-2xl px-3.5 py-2", {
  variants: {
    variant: {
      default: "",
      secondary: "bg-zinc-100 dark:bg-zinc-800",
      muted: "bg-zinc-100/70 dark:bg-zinc-900",
      outline: "border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
      ghost: "bg-transparent px-1",
      tinted: "bg-blue-50 dark:bg-blue-950/60",
      destructive: "bg-red-600 dark:bg-red-600/90",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function BubbleGroup(props: { align?: "start" | "end"; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("gap-1.5", props.align === "end" ? "items-end" : "items-start", props.class)}>
      {props.children}
    </View>
  );
}

export function Bubble(props: { variant?: BubbleVariant; class?: string; children?: JSX.Element }) {
  const variant = props.variant ?? "default";
  return (
    <View
      class={cn(
        bubbleVariants({ variant }),
        variant === "default" && currentTheme().primaryBg,
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function BubbleContent(props: { text?: string; inverted?: boolean; class?: string; children?: JSX.Element }) {
  return (
    <Text
      class={cn(
        "text-sm leading-5",
        props.inverted ? currentTheme().primaryText : "text-zinc-900 dark:text-zinc-100",
        props.class,
      )}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function BubbleReactions(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1 pt-1", props.class)}>{props.children}</View>;
}
