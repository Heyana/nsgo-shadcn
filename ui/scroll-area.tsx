import { Scroll, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface ScrollAreaProps {
  horizontal?: boolean;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ScrollArea(props: ScrollAreaProps) {
  return (
    <Scroll
      testID={props.testID}
      horizontal={props.horizontal}
      class={cn(
        "rounded-lg border border-border bg-background",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </Scroll>
  );
}

export function ScrollBar(props: {
  orientation?: "vertical" | "horizontal";
  class?: string;
  className?: string;
}) {
  return (
    <View
      class={cn(
        props.orientation === "horizontal" ? "h-1.5 w-full" : "h-full w-1.5",
        "rounded-full bg-muted/70",
        props.class,
        props.className,
      )}
    />
  );
}
