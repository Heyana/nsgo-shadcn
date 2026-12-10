import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export function Table(props: { class?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableHeader(props: { class?: string; children?: JSX.Element }) {
  return (
    <View
      class={cn(
        "border-b border-zinc-200 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/60",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableBody(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class)}>{props.children}</View>;
}

export function TableFooter(props: { class?: string; children?: JSX.Element }) {
  return (
    <View
      class={cn(
        "border-t border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/40",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableRow(props: { class?: string; onPress?: () => void; children?: JSX.Element }) {
  return (
    <View
      onPress={props.onPress}
      class={cn(
        "flex-row items-center border-b border-zinc-200 last:border-b-0 transition-colors hover:bg-zinc-50/80 dark:border-zinc-800 dark:hover:bg-zinc-900/50",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableHead(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-1 px-3 py-2.5", props.class)}>
      <Text class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
        {props.text}
        {props.children}
      </Text>
    </View>
  );
}

export function TableCell(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-1 px-3 py-2.5", props.class)}>
      <If when={props.text !== undefined}>
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.text}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function TableCaption(props: { text: string; class?: string }) {
  return (
    <Text class={cn("mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
    </Text>
  );
}
