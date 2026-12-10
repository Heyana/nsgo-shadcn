import { context, Scroll, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { cn } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface MessageScrollerContextValue {
  scrollable: () => boolean;
  setScrollable: (v: boolean) => void;
  atBottom: () => boolean;
  setAtBottom: (v: boolean) => void;
  scrollToBottom: () => void;
}

const MessageScrollerCtx = context<MessageScrollerContextValue>({
  scrollable: () => true,
  setScrollable: () => {},
  atBottom: () => true,
  setAtBottom: () => {},
  scrollToBottom: () => {},
});

export function useMessageScroller() {
  return MessageScrollerCtx();
}

export function useMessageScrollerScrollable(): () => boolean {
  return MessageScrollerCtx().scrollable;
}

export function useMessageScrollerVisibility(): () => boolean {
  const ctx = MessageScrollerCtx();
  return () => ctx.scrollable() && !ctx.atBottom();
}

export function MessageScrollerProvider(props: {
  onScrollToBottom?: () => void;
  children?: JSX.Element;
}) {
  const scrollable = signal(true);
  const atBottom = signal(true);
  const scrollToBottom = () => {
    atBottom.set(true);
    props.onScrollToBottom?.();
  };
  return (
    <MessageScrollerCtx.Provider
      value={{
        scrollable,
        setScrollable: (v) => scrollable.set(v),
        atBottom,
        setAtBottom: (v) => atBottom.set(v),
        scrollToBottom,
      }}
    >
      {props.children}
    </MessageScrollerCtx.Provider>
  );
}

export function MessageScroller(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function MessageScrollerViewport(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <Scroll class={cn("max-h-72 w-full", props.class, props.className)}>{props.children}</Scroll>;
}

export function MessageScrollerContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full gap-3 p-4", props.class, props.className)}>{props.children}</View>;
}

export function MessageScrollerItem(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full items-start", props.class, props.className)}>{props.children}</View>;
}

export function MessageScrollerButton(props: { label?: string; onPress?: () => void; class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  const ctx = MessageScrollerCtx();
  return (
    <View
      testID={props.testID}
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      onPress={() => {
        ctx.scrollToBottom();
        props.onPress?.();
      }}
      class={cn(
        "flex-row items-center gap-1.5 self-center rounded-full border border-border bg-background px-3 py-1 shadow-xs hover:bg-muted",
        props.class,
        props.className,
      )}
    >
      <Icon name="arrow-down" size={12} tone="muted" />
      <Text class="text-xs font-medium text-foreground">
        {props.children ?? props.label ?? "Latest"}
      </Text>
    </View>
  );
}
