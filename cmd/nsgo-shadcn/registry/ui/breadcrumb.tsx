import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export function Breadcrumb(props: { class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View testID={props.testID} class={cn("flex-row flex-wrap items-center gap-1.5", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function BreadcrumbList(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row flex-wrap items-center gap-1.5", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function BreadcrumbItem(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1.5", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function BreadcrumbLink(props: {
  label?: string;
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View role="link" onPress={props.onPress} class="rounded px-1 py-0.5 hover:bg-muted">
      <If when={Boolean(props.label)}>
        <Text class={cn("text-xs font-medium text-muted-foreground", props.class, props.className)}>
          {props.label}
        </Text>
      </If>
      {props.children}
    </View>
  );
}

export function BreadcrumbPage(props: { label?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("px-1 text-xs font-semibold text-foreground", props.class, props.className)}>
      {props.label}
      {props.children}
    </Text>
  );
}

export function BreadcrumbSeparator(props: { symbol?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.children ?? props.symbol ?? "/"}
    </Text>
  );
}

export function BreadcrumbEllipsis(props: { class?: string; className?: string }) {
  return (
    <View class={cn("size-6 items-center justify-center rounded", props.class, props.className)}>
      <Text class="text-xs text-muted-foreground">…</Text>
    </View>
  );
}
