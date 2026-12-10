import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";
import { Label } from "./label";

export function FieldSet(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-4", props.class, props.className)}>{props.children}</View>;
}

export function FieldLegend(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm font-semibold text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function FieldGroup(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-4", props.class, props.className)}>{props.children}</View>;
}

export function Field(props: {
  orientation?: "vertical" | "horizontal";
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const horizontal = props.orientation === "horizontal";
  return (
    <View
      class={cn(
        "w-full gap-1.5",
        horizontal ? "flex-row items-center justify-between gap-3" : "flex-col",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function FieldContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-1", props.class, props.className)}>{props.children}</View>;
}

export function FieldLabel(props: {
  text?: string;
  required?: boolean;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <Label text={props.text} required={props.required} class={cn(props.class, props.className)}>
      {props.children}
    </Label>
  );
}

export function FieldTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm font-medium text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function FieldDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function FieldSeparator(props: { text?: string; class?: string; className?: string }) {
  return (
    <View class={cn("my-1 flex-row items-center gap-2", props.class, props.className)}>
      <View class="h-px flex-1 bg-muted" />
      <If when={Boolean(props.text)}>
        <Text class="text-xs text-muted-foreground">{props.text}</Text>
        <View class="h-px flex-1 bg-muted" />
      </If>
    </View>
  );
}

export function FieldError(props: { message?: string | null; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <If when={Boolean(props.message) || Boolean(props.children)}>
      <Text role="alert" accessibilityLiveRegion="polite" class={cn("text-xs font-medium text-destructive", props.class, props.className)}>
        {props.message ?? ""}
        {props.children}
      </Text>
    </If>
  );
}
