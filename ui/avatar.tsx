import { Image, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva } from "../lib/utils";

export type AvatarSize = "sm" | "default" | "lg";

const avatarSizes = cva(
  "items-center justify-center overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800",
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
  children?: JSX.Element;
}

export function Avatar(props: AvatarProps) {
  return (
    <View class={cn(avatarSizes({ size: props.size ?? "default" }), props.class)}>
      {props.children}
    </View>
  );
}

export function AvatarImage(props: { src: string; class?: string }) {
  return <Image src={props.src} class={cn("size-full", props.class)} />;
}

export function AvatarFallback(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs font-semibold text-zinc-700 dark:text-zinc-200", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}
