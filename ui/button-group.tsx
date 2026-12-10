import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";

export const buttonGroupVariants = cva(
  "overflow-hidden rounded-md border border-border bg-background",
  {
    variants: {
      orientation: {
        horizontal: "flex-row items-center",
        vertical: "flex-col",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

export interface ButtonGroupProps {
  orientation?: "horizontal" | "vertical";
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function ButtonGroup(props: ButtonGroupProps) {
  return (
    <View
      testID={props.testID}
      role="group"
      class={cn(
        buttonGroupVariants({ orientation: props.orientation ?? "horizontal" }),
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function ButtonGroupSeparator(props: {
  orientation?: "horizontal" | "vertical";
  class?: string;
  className?: string;
}) {
  const horizontal = props.orientation === "horizontal";
  return (
    <View
      class={cn(
        horizontal ? "h-px w-full" : "h-5 w-px",
        "bg-border",
        props.class,
        props.className,
      )}
    />
  );
}

export function ButtonGroupText(props: {
  text?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View class={cn("flex-row items-center bg-muted px-3 py-1.5", props.class, props.className)}>
      <If when={Boolean(props.text)}>
        <Text class="text-xs font-medium text-muted-foreground">{props.text}</Text>
      </If>
      {props.children}
    </View>
  );
}
