import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon, type IconName } from "../lib/icons";
import { cn, cva } from "../lib/utils";

export type AttachmentSize = "default" | "sm" | "xs";
export type AttachmentMediaVariant = "icon" | "image";

const attachmentVariants = cva(
  "flex-row items-center gap-2.5 rounded-lg border border-border bg-background",
  {
    variants: {
      size: {
        default: "p-2.5",
        sm: "px-2 py-1.5",
        xs: "px-2 py-1",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const attachmentMediaVariants = cva("shrink-0 items-center justify-center overflow-hidden rounded-md", {
  variants: {
    variant: {
      icon: "size-8 bg-muted",
      image: "size-10 bg-muted",
    },
  },
  defaultVariants: {
    variant: "icon",
  },
});

export function AttachmentGroup(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row flex-wrap items-center gap-2", props.class, props.className)}>{props.children}</View>;
}

export function Attachment(props: { size?: AttachmentSize; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn(attachmentVariants({ size: props.size ?? "default" }), props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function AttachmentTrigger(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onPress} class={cn("flex-row items-center gap-2", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function AttachmentMedia(props: { variant?: AttachmentMediaVariant; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn(attachmentMediaVariants({ variant: props.variant ?? "icon" }), props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function AttachmentContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function AttachmentTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs font-medium text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AttachmentDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-[11px] text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AttachmentActions(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1", props.class, props.className)}>{props.children}</View>;
}

export function AttachmentAction(props: {
  icon?: IconName;
  label?: string;
  onPress?: () => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      testID={props.testID}
      role="button"
      onPress={props.onPress}
      class={cn("size-6 items-center justify-center rounded hover:bg-muted", props.class, props.className)}
    >
      <If when={Boolean(props.icon)}>
        <Icon name={props.icon!} size={12} tone="muted" />
      </If>
      <If when={!props.icon && Boolean(props.label)}>
        <Text class="text-xs text-muted-foreground">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}
