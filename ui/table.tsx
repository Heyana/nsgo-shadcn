import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export function Table(props: { class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full overflow-hidden rounded-lg border border-border",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View
      class={cn(
        "border-b border-border bg-muted/50",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableBody(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class, props.className)}>{props.children}</View>;
}

export function TableFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View
      class={cn(
        "border-t border-border bg-muted/40",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableRow(props: { class?: string;
  className?: string; onPress?: () => void; children?: JSX.Element }) {
  return (
    <View
      role="button" onPress={props.onPress}
      class={cn(
        "flex-row items-center border-b border-border last:border-b-0 transition-colors hover:bg-muted/50",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function TableHead(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-1 px-3 py-2.5", props.class, props.className)}>
      <Text class="text-xs font-medium text-muted-foreground">
        {props.text}
        {props.children}
      </Text>
    </View>
  );
}

export function TableCell(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-1 px-3 py-2.5", props.class, props.className)}>
      <If when={props.text !== undefined}>
        <Text class="text-sm text-foreground">{props.text}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function TableCaption(props: { text: string; class?: string; className?: string }) {
  return (
    <Text class={cn("mt-2 text-center text-xs text-muted-foreground", props.class, props.className)}>
      {props.text}
    </Text>
  );
}
