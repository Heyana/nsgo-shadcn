import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface TooltipProps {
  content: string;
  class?: string;
  children?: JSX.Element;
}

export function Tooltip(props: TooltipProps) {
  const open = signal(false);

  return (
    <View class={cn("relative items-center", props.class)}>
      <View
        onPress={() => open.update((v) => !v)}
        class="items-center justify-center"
      >
        {props.children}
      </View>
      <If when={open()}>
        <View class="mt-1.5 rounded-md bg-zinc-900 px-2.5 py-1 shadow-md dark:bg-zinc-100">
          <Text class="text-xs font-medium text-zinc-50 dark:text-zinc-900">
            {props.content}
          </Text>
        </View>
      </If>
    </View>
  );
}
