import { Image, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";

export type AvatarSize = "sm" | "default" | "lg";

const avatarSizes = cva(
  "relative items-center justify-center overflow-hidden rounded-full bg-muted",
  {
    variants: {
      size: {
        sm: "size-8",
        default: "size-10",
        lg: "size-12",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface AvatarProps {
  size?: AvatarSize;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function Avatar(props: AvatarProps) {
  return (
    <View class={cn(avatarSizes({ size: props.size ?? "default" }), props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function AvatarImage(props: { src: string; class?: string; className?: string }) {
  return <Image src={props.src} class={cn("size-full", props.class, props.className)} />;
}

export function AvatarFallback(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs font-semibold text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AvatarBadge(props: { class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View
      class={cn(
        "absolute right-0 bottom-0 size-2.5 items-center justify-center rounded-full border-2 border-background bg-success",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function AvatarGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center -space-x-2", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function AvatarGroupCount(props: { count?: number | string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View
      class={cn(
        "size-8 items-center justify-center rounded-full border-2 border-background bg-muted",
        props.class,
        props.className,
      )}
    >
      <Text class="text-xs font-medium text-muted-foreground">
        {props.count !== undefined ? `+${props.count}` : ""}
        {props.children}
      </Text>
    </View>
  );
}
