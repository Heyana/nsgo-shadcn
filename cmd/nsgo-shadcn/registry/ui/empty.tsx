import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface EmptyProps {
  title: string;
  description?: string;
  icon?: string;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Empty(props: EmptyProps) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-8 dark:border-zinc-800 dark:bg-zinc-900/30",
        props.class,
      )}
    >
      <If when={Boolean(props.icon)}>
        <Text class="text-2xl">{props.icon}</Text>
      </If>
      <Text class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {props.title}
      </Text>
      <If when={Boolean(props.description)}>
        <Text class="max-w-xs text-center text-xs text-zinc-500 dark:text-zinc-400">
          {props.description}
        </Text>
      </If>
      <If when={Boolean(props.children)}>
        <View class="pt-2">{props.children}</View>
      </If>
    </View>
  );
}
