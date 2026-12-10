import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface KbdProps {
  keys?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function Kbd(props: KbdProps) {
  return (
    <View
      class={cn(
        "items-center justify-center rounded border border-border bg-muted px-1.5 py-0.5",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.keys)}>
        <Text class="font-mono text-[11px] font-medium text-muted-foreground">
          {props.keys}
        </Text>
      </If>
      {props.children}
    </View>
  );
}

export function KbdGroup(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1", props.class, props.className)}>
      {props.children}
    </View>
  );
}
