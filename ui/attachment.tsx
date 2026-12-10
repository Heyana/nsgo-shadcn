import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon, type IconName } from "../lib/icons";
import { cn, cva } from "../lib/utils";

export type AttachmentSize = "default" | "sm" | "xs";
export type AttachmentMediaVariant = "icon" | "image";

const attachmentVariants = cva(
  "flex-row items-center gap-2.5 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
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
      icon: "size-8 bg-zinc-100 dark:bg-zinc-900",
      image: "size-10 bg-zinc-100 dark:bg-zinc-800",
    },
  },
  defaultVariants: {
    variant: "icon",
  },
});

export function AttachmentGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row flex-wrap items-center gap-2", props.class)}>{props.children}</View>;
}

export function Attachment(props: { size?: AttachmentSize; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn(attachmentVariants({ size: props.size ?? "default" }), props.class)}>
      {props.children}
    </View>
  );
}

export function AttachmentTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onPress} class={cn("flex-row items-center gap-2", props.class)}>
      {props.children}
    </View>
  );
}

export function AttachmentMedia(props: { variant?: AttachmentMediaVariant; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn(attachmentMediaVariants({ variant: props.variant ?? "icon" }), props.class)}>
      {props.children}
    </View>
  );
}

export function AttachmentContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-0.5", props.class)}>{props.children}</View>;
}

export function AttachmentTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs font-medium text-zinc-950 dark:text-zinc-50", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AttachmentDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-[11px] text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AttachmentActions(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1", props.class)}>{props.children}</View>;
}

export function AttachmentAction(props: {
  icon?: IconName;
  label?: string;
  onPress?: () => void;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      testID={props.testID}
      role="button"
      onPress={props.onPress}
      class={cn("size-6 items-center justify-center rounded hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}
    >
      <If when={Boolean(props.icon)}>
        <Icon name={props.icon!} size={12} tone="muted" />
      </If>
      <If when={!props.icon && Boolean(props.label)}>
        <Text class="text-xs text-zinc-500 dark:text-zinc-400">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}
