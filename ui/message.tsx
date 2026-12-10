import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export function MessageGroup(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-3", props.class, props.className)}>{props.children}</View>;
}

export function Message(props: { from?: "user" | "assistant"; class?: string;
  className?: string; children?: JSX.Element }) {
  const isUser = props.from === "user";
  return (
    <View class={cn("w-full flex-row items-start gap-2.5", isUser ? "justify-end" : "justify-start", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function MessageAvatar(props: { initials?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("size-7 shrink-0 items-center justify-center rounded-full bg-muted", props.class, props.className)}>
      <If when={Boolean(props.initials)}>
        <Text class="text-[11px] font-semibold text-foreground">{props.initials}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function MessageHeader(props: { author?: string; time?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-2", props.class, props.className)}>
      <If when={Boolean(props.author)}>
        <Text class="text-xs font-semibold text-foreground">{props.author}</Text>
      </If>
      <If when={Boolean(props.time)}>
        <Text class="text-[11px] text-muted-foreground">{props.time}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function MessageContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("max-w-[82%] gap-1", props.class, props.className)}>{props.children}</View>;
}

export function MessageFooter(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-2 pt-0.5", props.class, props.className)}>
      <If when={Boolean(props.text)}>
        <Text class="text-[11px] text-muted-foreground">{props.text}</Text>
      </If>
      {props.children}
    </View>
  );
}
