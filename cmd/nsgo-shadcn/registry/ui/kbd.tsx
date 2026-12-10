import { Text, View } from "nsgo";
import { cn } from "../lib/utils";

export interface KbdProps {
  keys: string;
  class?: string;
}

export function Kbd(props: KbdProps) {
  return (
    <View
      class={cn(
        "items-center justify-center rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 dark:border-zinc-700 dark:bg-zinc-800",
        props.class,
      )}
    >
      <Text class="font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
        {props.keys}
      </Text>
    </View>
  );
}
