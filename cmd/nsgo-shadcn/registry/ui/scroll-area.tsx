import { Scroll, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface ScrollAreaProps {
  horizontal?: boolean;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ScrollArea(props: ScrollAreaProps) {
  return (
    <Scroll
      testID={props.testID}
      horizontal={props.horizontal}
      class={cn(
        "rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      {props.children}
    </Scroll>
  );
}

export function ScrollBar(props: {
  orientation?: "vertical" | "horizontal";
  class?: string;
}) {
  return (
    <View
      class={cn(
        props.orientation === "horizontal" ? "h-1.5 w-full" : "h-full w-1.5",
        "rounded-full bg-zinc-200/70 dark:bg-zinc-800/70",
        props.class,
      )}
    />
  );
}
