import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface CardProps {
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Card(props: CardProps) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "rounded-xl border border-border bg-background shadow-xs",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function CardHeader(props: CardProps) {
  return (
    <View testID={props.testID} class={cn("gap-1.5 p-5", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function CardAction(props: CardProps) {
  return (
    <View testID={props.testID} class={cn("self-end flex-row items-center gap-2", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function CardTitle(props: { class?: string;
  className?: string; children?: JSX.Element; text?: string }) {
  return (
    <Text
      class={cn(
        "text-base font-semibold tracking-tight text-foreground",
        props.class,
        props.className,
      )}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function CardDescription(props: { class?: string;
  className?: string; children?: JSX.Element; text?: string }) {
  return (
    <Text
      class={cn("text-sm text-muted-foreground", props.class, props.className)}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function CardContent(props: CardProps) {
  return (
    <View testID={props.testID} class={cn("px-5 pb-5", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function CardFooter(props: CardProps) {
  return (
    <View
      testID={props.testID}
      class={cn("flex-row items-center gap-2 px-5 pb-5 pt-1", props.class, props.className)}
    >
      {props.children}
    </View>
  );
}
