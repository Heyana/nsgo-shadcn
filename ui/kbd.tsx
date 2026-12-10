import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface KbdProps {
  keys?: string;
  class?: string;
  children?: JSX.Element;
}

export function Kbd(props: KbdProps) {
  return (
    <View
      class={cn(
        "items-center justify-center rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 dark:border-zinc-700 dark:bg-zinc-800",
        props.class,
      )}
    >
      <If when={Boolean(props.keys)}>
        <Text class="font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
          {props.keys}
        </Text>
      </If>
      {props.children}
    </View>
  );
}

export function KbdGroup(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1", props.class)}>
      {props.children}
    </View>
  );
}
