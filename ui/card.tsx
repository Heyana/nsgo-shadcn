import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface CardProps {
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Card(props: CardProps) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "rounded-xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function CardHeader(props: CardProps) {
  return (
    <View testID={props.testID} class={cn("gap-1.5 p-5", props.class)}>
      {props.children}
    </View>
  );
}

export function CardAction(props: CardProps) {
  return (
    <View testID={props.testID} class={cn("self-end flex-row items-center gap-2", props.class)}>
      {props.children}
    </View>
  );
}

export function CardTitle(props: { class?: string; children?: JSX.Element; text?: string }) {
  return (
    <Text
      class={cn(
        "text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50",
        props.class,
      )}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function CardDescription(props: { class?: string; children?: JSX.Element; text?: string }) {
  return (
    <Text
      class={cn("text-sm text-zinc-500 dark:text-zinc-400", props.class)}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function CardContent(props: CardProps) {
  return (
    <View testID={props.testID} class={cn("px-5 pb-5", props.class)}>
      {props.children}
    </View>
  );
}

export function CardFooter(props: CardProps) {
  return (
    <View
      testID={props.testID}
      class={cn("flex-row items-center gap-2 px-5 pb-5 pt-1", props.class)}
    >
      {props.children}
    </View>
  );
}
