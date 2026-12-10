import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export type SheetSide = "top" | "right" | "bottom" | "left";

interface SheetContextValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  side: SheetSide;
  testID?: string;
}

const SheetCtx = context<SheetContextValue>({
  open: () => false,
  setOpen: () => {},
  side: "right",
});

export interface SheetProps {
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: SheetSide;
  testID?: string;
  children?: JSX.Element;
}

export function Sheet(props: SheetProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const setOpen = (v: boolean) => {
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };

  return (
    <SheetCtx.Provider
      value={{
        open: isOpen,
        setOpen,
        side: props.side ?? "right",
        testID: props.testID,
      }}
    >
      {props.children}
    </SheetCtx.Provider>
  );
}

export function SheetTrigger(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = SheetCtx();
  return (
    <View
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(true);
      }}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function SheetClose(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = SheetCtx();
  return (
    <View
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(false);
      }}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function SheetContent(props: {
  side?: SheetSide;
  showCloseButton?: boolean;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = SheetCtx();
  const side = props.side ?? ctx.side ?? "right";
  const dialogTestID = props.testID ?? ctx.testID;
  const popupPosClass =
    side === "left"
      ? "self-start h-full w-80 max-w-full"
      : side === "top"
        ? "mb-auto w-full"
        : side === "bottom"
          ? "mt-auto w-full"
          : "self-end h-full w-80 max-w-full";
  const preset =
    side === "left"
      ? "sheet-left"
      : side === "top"
        ? "sheet-top"
        : side === "bottom"
          ? "sheet-bottom"
          : "sheet-right";
  const borderClass =
    side === "top"
      ? "w-full border-b"
      : side === "bottom"
        ? "w-full rounded-t-2xl border-t"
        : side === "left"
          ? "h-full w-full border-r"
          : "h-full w-full border-l";

  return (
    <BaseDialog
      testID={dialogTestID}
      backdropTestID={dialogTestID ? `${dialogTestID}-backdrop` : undefined}
      open={ctx.open()}
      animation="fade"
      closeOnBackdropPress
      closeOnEscape
      onOpenChange={(e) => ctx.setOpen(e.open)}
      backdropClass="bg-black/50"
      class={popupPosClass}
    >
      <MotionSurface
        open={ctx.open}
        preset={preset}
        class={cn(
          "relative gap-4 border-border bg-background p-6 shadow-xl",
          borderClass,
          props.class,
          props.className,
        )}
      >
        <If when={props.showCloseButton ?? true}>
          <View
            role="button"
            focusable
      focusVisibleStyle={focusRingStyle()}
            accessibilityLabel="Close sheet"
            onPress={() => ctx.setOpen(false)}
            class="absolute right-4 top-4 size-7 items-center justify-center rounded-md hover:bg-muted"
          >
            <Icon name="x" size={14} tone="muted" />
          </View>
        </If>
        {props.children}
      </MotionSurface>
    </BaseDialog>
  );
}

export function SheetHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class, props.className)}>{props.children}</View>;
}

export function SheetTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-base font-semibold text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function SheetDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function SheetFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class, props.className)}>
      {props.children}
    </View>
  );
}
