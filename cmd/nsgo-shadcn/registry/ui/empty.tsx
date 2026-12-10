import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon, ICON_PATHS, type IconName } from "../lib/icons";
import { cn, cva } from "../lib/utils";

export interface EmptyProps {
  title: string;
  description?: string;
  icon?: IconName | string;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Empty(props: EmptyProps) {
  const isKnownIcon = Boolean(props.icon && props.icon in ICON_PATHS);
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-8 dark:border-zinc-800 dark:bg-zinc-900/30",
        props.class,
      )}
    >
      <If when={Boolean(props.icon)}>
        <If
          when={isKnownIcon}
          else={<Text class="text-2xl">{props.icon}</Text>}
        >
          <View class="size-10 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <Icon name={props.icon as IconName} size={20} tone="muted" />
          </View>
        </If>
      </If>
      <Text class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {props.title}
      </Text>
      <If when={Boolean(props.description)}>
        <Text class="max-w-xs text-center text-xs text-zinc-500 dark:text-zinc-400">
          {props.description}
        </Text>
      </If>
      <If when={Boolean(props.children)}>
        <View class="pt-2">{props.children}</View>
      </If>
    </View>
  );
}

export type EmptyMediaVariant = "default" | "icon";

const emptyMediaVariants = cva("items-center justify-center", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-10 rounded-lg bg-zinc-100 dark:bg-zinc-900",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function EmptyHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("items-center gap-2", props.class)}>{props.children}</View>;
}

export function EmptyMedia(props: { variant?: EmptyMediaVariant; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn(emptyMediaVariants({ variant: props.variant ?? "default" }), props.class)}>
      {props.children}
    </View>
  );
}

export function EmptyTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("text-base font-semibold text-zinc-950 dark:text-zinc-50", props.class)}>{props.text}{props.children}</Text>;
}

export function EmptyDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("text-center text-sm text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function EmptyContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full items-center gap-3 pt-2", props.class)}>{props.children}</View>;
}
