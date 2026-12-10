import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export type SheetSide = "right" | "left" | "bottom";

export interface SheetProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  side?: SheetSide;
  testID?: string;
  children?: JSX.Element;
}

export function Sheet(props: SheetProps) {
  const side = props.side ?? "right";
  const alignClass =
    side === "left"
      ? "items-start justify-center"
      : side === "bottom"
        ? "items-center justify-end"
        : "items-end justify-center";

  return (
    <BaseDialog
      testID={props.testID}
      open={resolve(props.open)}
      animation="slide"
      onOpenChange={(e) => props.onOpenChange?.(e.open)}
      backdropClass="bg-black/50"
      class={alignClass}
    >
      {props.children}
    </BaseDialog>
  );
}

export function SheetContent(props: {
  side?: SheetSide;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const side = props.side ?? "right";
  const sizeClass =
    side === "bottom"
      ? "w-full rounded-t-2xl border-t"
      : side === "left"
        ? "h-full w-80 max-w-full border-r"
        : "h-full w-80 max-w-full border-l";

  return (
    <View
      testID={props.testID}
      class={cn(
        "gap-4 border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950",
        sizeClass,
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function SheetHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class)}>{props.children}</View>;
}

export function SheetTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-base font-semibold text-zinc-950 dark:text-zinc-50", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function SheetDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function SheetFooter(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class)}>
      {props.children}
    </View>
  );
}
