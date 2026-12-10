import { Scroll, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { cn } from "../lib/utils";

export function MessageScrollerProvider(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function MessageScroller(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("relative w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function MessageScrollerViewport(props: { class?: string; children?: JSX.Element }) {
  return <Scroll class={cn("max-h-72 w-full", props.class)}>{props.children}</Scroll>;
}

export function MessageScrollerContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-3 p-4", props.class)}>{props.children}</View>;
}

export function MessageScrollerItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full items-start", props.class)}>{props.children}</View>;
}

export function MessageScrollerButton(props: { label?: string; onPress?: () => void; class?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View
      testID={props.testID}
      role="button"
      onPress={props.onPress}
      class={cn(
        "flex-row items-center gap-1.5 self-center rounded-full border border-zinc-200 bg-white px-3 py-1 shadow-xs hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800",
        props.class,
      )}
    >
      <Icon name="arrow-down" size={12} tone="muted" />
      <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-200">
        {props.children ?? props.label ?? "Latest"}
      </Text>
    </View>
  );
}
