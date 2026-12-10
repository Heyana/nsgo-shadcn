import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export function Breadcrumb(props: { class?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View testID={props.testID} class={cn("flex-row flex-wrap items-center gap-1.5", props.class)}>
      {props.children}
    </View>
  );
}

export function BreadcrumbItem(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1.5", props.class)}>
      {props.children}
    </View>
  );
}

export function BreadcrumbLink(props: { label: string; onPress?: () => void; class?: string }) {
  return (
    <View onPress={props.onPress} class="rounded px-1 py-0.5 hover:bg-zinc-100 dark:hover:bg-zinc-800">
      <Text class={cn("text-xs font-medium text-zinc-500 dark:text-zinc-400", props.class)}>
        {props.label}
      </Text>
    </View>
  );
}

export function BreadcrumbPage(props: { label: string; class?: string }) {
  return (
    <Text class={cn("px-1 text-xs font-semibold text-zinc-950 dark:text-zinc-50", props.class)}>
      {props.label}
    </Text>
  );
}

export function BreadcrumbSeparator(props: { symbol?: string }) {
  return (
    <Text class="text-xs text-zinc-400 dark:text-zinc-600">
      {props.symbol ?? "/"}
    </Text>
  );
}
