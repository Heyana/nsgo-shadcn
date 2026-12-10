import { context, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export type SheetSide = "right" | "left" | "bottom";

interface SheetContextValue {
  setOpen: (open: boolean) => void;
}

const SheetCtx = context<SheetContextValue>({ setOpen: () => {} });

export interface SheetProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  side?: SheetSide;
  testID?: string;
  children?: JSX.Element;
}

export function Sheet(props: SheetProps) {
  const side = props.side ?? "right";
  const popupPosClass =
    side === "left"
      ? "self-start h-full w-80 max-w-full"
      : side === "bottom"
        ? "mt-auto w-full"
        : "self-end h-full w-80 max-w-full";

  return (
    <SheetCtx.Provider value={{ setOpen: (v) => props.onOpenChange?.(v) }}>
      <BaseDialog
        testID={props.testID}
        backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
        open={resolve(props.open)}
        animation="slide"
        closeOnBackdropPress
        closeOnEscape
        onOpenChange={(e) => props.onOpenChange?.(e.open)}
        backdropClass="bg-black/50"
        class={popupPosClass}
      >
        {props.children}
      </BaseDialog>
    </SheetCtx.Provider>
  );
}

export function SheetTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  const ctx = SheetCtx();
  return (
    <View
      role="button"
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(true);
      }}
      class={props.class}
    >
      {props.children}
    </View>
  );
}

export function SheetClose(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  const ctx = SheetCtx();
  return (
    <View
      role="button"
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(false);
      }}
      class={props.class}
    >
      {props.children}
    </View>
  );
}

export function SheetContent(props: {
  side?: SheetSide;
  showCloseButton?: boolean;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = SheetCtx();
  const side = props.side ?? "right";
  const preset =
    side === "left"
      ? "sheet-left"
      : side === "bottom"
        ? "sheet-bottom"
        : "sheet-right";
  const borderClass =
    side === "bottom"
      ? "w-full rounded-t-2xl border-t"
      : side === "left"
        ? "h-full w-full border-r"
        : "h-full w-full border-l";

  return (
    <MotionSurface
      preset={preset}
      testID={props.testID}
      class={cn(
        "relative gap-4 border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950",
        borderClass,
        props.class,
      )}
    >
      <If when={props.showCloseButton ?? true}>
        <View
          role="button"
          accessibilityLabel="Close sheet"
          onPress={() => ctx.setOpen(false)}
          class="absolute right-4 top-4 size-7 items-center justify-center rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <Icon name="x" size={14} tone="muted" />
        </View>
      </If>
      {props.children}
    </MotionSurface>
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
