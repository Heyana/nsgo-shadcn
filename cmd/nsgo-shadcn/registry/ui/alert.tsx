import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";

export type AlertVariant = "default" | "destructive" | "success" | "warning";

const alertVariants = cva("w-full gap-1 rounded-lg border px-4 py-3", {
  variants: {
    variant: {
      default:
        "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
      destructive:
        "border-red-200 bg-red-50/70 dark:border-red-900/60 dark:bg-red-950/30",
      success:
        "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30",
      warning:
        "border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface AlertProps {
  variant?: AlertVariant;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Alert(props: AlertProps) {
  return (
    <View
      testID={props.testID}
      class={cn(alertVariants({ variant: props.variant ?? "default" }), props.class)}
    >
      {props.children}
    </View>
  );
}

export function AlertTitle(props: { text?: string; variant?: AlertVariant; class?: string; children?: JSX.Element }) {
  const color =
    props.variant === "destructive"
      ? "text-red-700 dark:text-red-400"
      : props.variant === "success"
        ? "text-emerald-700 dark:text-emerald-400"
        : props.variant === "warning"
          ? "text-amber-700 dark:text-amber-400"
          : "text-zinc-950 dark:text-zinc-50";
  return (
    <Text class={cn("text-sm font-semibold tracking-tight", color, props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AlertDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-zinc-600 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}
