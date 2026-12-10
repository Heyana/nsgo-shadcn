import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";

export type AlertVariant = "default" | "destructive" | "success" | "warning";

export const alertVariants = cva("w-full gap-1 rounded-lg border px-4 py-3", {
  variants: {
    variant: {
      default: "border-border bg-card",
      destructive: "border-destructive/50 bg-destructive/10",
      success: "border-success/40 bg-success/10",
      warning: "border-warning/40 bg-warning/10",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface AlertProps {
  variant?: AlertVariant;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Alert(props: AlertProps) {
  return (
    <View
      testID={props.testID}
      role="alert"
      accessibilityLiveRegion="polite"
      class={cn(alertVariants({ variant: props.variant ?? "default" }), props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function AlertTitle(props: { text?: string; variant?: AlertVariant; class?: string; className?: string; children?: JSX.Element }) {
  const color =
    props.variant === "destructive"
      ? "text-destructive"
      : props.variant === "success"
        ? "text-success"
        : props.variant === "warning"
          ? "text-warning"
          : "text-card-foreground";
  return (
    <Text class={cn("text-sm font-semibold tracking-tight", color, props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AlertDescription(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}
