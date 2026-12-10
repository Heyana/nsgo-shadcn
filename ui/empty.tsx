import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon, ICON_PATHS, type IconName } from "../lib/icons";
import { cn, cva } from "../lib/utils";

export interface EmptyProps {
  title: string;
  description?: string;
  icon?: IconName | string;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Empty(props: EmptyProps) {
  const isKnownIcon = Boolean(props.icon && props.icon in ICON_PATHS);
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/40 px-6 py-8",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.icon)}>
        <If
          when={isKnownIcon}
          else={<Text class="text-2xl">{props.icon}</Text>}
        >
          <View class="size-10 items-center justify-center rounded-lg bg-muted">
            <Icon name={props.icon as IconName} size={20} tone="muted" />
          </View>
        </If>
      </If>
      <Text class="text-sm font-semibold text-foreground">
        {props.title}
      </Text>
      <If when={Boolean(props.description)}>
        <Text class="max-w-xs text-center text-xs text-muted-foreground">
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
      icon: "size-10 rounded-lg bg-muted",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function EmptyHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("items-center gap-2", props.class, props.className)}>{props.children}</View>;
}

export function EmptyMedia(props: { variant?: EmptyMediaVariant; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn(emptyMediaVariants({ variant: props.variant ?? "default" }), props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function EmptyTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return <Text class={cn("text-base font-semibold text-foreground", props.class, props.className)}>{props.text}{props.children}</Text>;
}

export function EmptyDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return <Text class={cn("text-center text-sm text-muted-foreground", props.class, props.className)}>{props.text}{props.children}</Text>;
}

export function EmptyContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full items-center gap-3 pt-2", props.class, props.className)}>{props.children}</View>;
}
