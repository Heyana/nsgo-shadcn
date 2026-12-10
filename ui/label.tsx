import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface LabelProps {
  text?: string;
  required?: boolean;
  disabled?: boolean;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function Label(props: LabelProps) {
  return (
    <View class="flex-row items-center gap-1">
      <Text
        class={cn(
          "text-sm font-medium text-foreground",
          props.disabled && "opacity-50",
          props.class,
          props.className,
        )}
      >
        {props.text}
        {props.children}
      </Text>
      <If when={Boolean(props.required)}>
        <Text class="text-xs font-semibold text-destructive">*</Text>
      </If>
    </View>
  );
}
