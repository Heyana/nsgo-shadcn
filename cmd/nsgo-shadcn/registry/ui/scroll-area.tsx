import { Scroll } from "nsgo";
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
