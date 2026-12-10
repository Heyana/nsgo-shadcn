import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface ButtonGroupProps {
  orientation?: "horizontal" | "vertical";
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ButtonGroup(props: ButtonGroupProps) {
  const vertical = props.orientation === "vertical";
  return (
    <View
      testID={props.testID}
      class={cn(
        "self-start overflow-hidden rounded-md border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
        vertical ? "flex-col" : "flex-row items-center",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function ButtonGroupSeparator(props: {
  orientation?: "horizontal" | "vertical";
  class?: string;
}) {
  const horizontal = props.orientation === "horizontal";
  return (
    <View
      class={cn(
        horizontal ? "h-px w-full" : "h-5 w-px",
        "bg-zinc-200 dark:bg-zinc-800",
        props.class,
      )}
    />
  );
}

export function ButtonGroupText(props: {
  text?: string;
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View class={cn("flex-row items-center bg-zinc-50 px-3 py-1.5 dark:bg-zinc-900", props.class)}>
      <If when={Boolean(props.text)}>
        <Text class="text-xs font-medium text-zinc-600 dark:text-zinc-300">{props.text}</Text>
      </If>
      {props.children}
    </View>
  );
}
