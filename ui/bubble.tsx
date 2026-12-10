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
      secondary: "bg-muted",
      muted: "bg-muted/70",
      outline: "border border-border bg-background",
      ghost: "bg-transparent px-1",
      tinted: "bg-info/15",
      destructive: "bg-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function BubbleGroup(props: { align?: "start" | "end"; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("gap-1.5", props.align === "end" ? "items-end" : "items-start", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function Bubble(props: { variant?: BubbleVariant; class?: string; className?: string; children?: JSX.Element }) {
  const variant = props.variant ?? "default";
  return (
    <View
      class={cn(
        bubbleVariants({ variant }),
        variant === "default" && currentTheme().primaryBg,
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function BubbleContent(props: { text?: string; inverted?: boolean; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text
      class={cn(
        "text-sm leading-5",
        props.inverted ? currentTheme().primaryText : "text-foreground",
        props.class,
        props.className,
      )}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function BubbleReactions(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1 pt-1", props.class, props.className)}>{props.children}</View>;
}
