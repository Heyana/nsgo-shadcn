import { context, safeAreaInsets, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface DrawerContextValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  testID?: string;
}

const DrawerCtx = context<DrawerContextValue>({
  open: () => false,
  setOpen: () => {},
});

export interface DrawerProps {
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  testID?: string;
  children?: JSX.Element;
}

export function Drawer(props: DrawerProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const setOpen = (v: boolean) => {
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };

  return (
    <DrawerCtx.Provider value={{ open: isOpen, setOpen, testID: props.testID }}>
      {props.children}
    </DrawerCtx.Provider>
  );
}

export function DrawerTrigger(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = DrawerCtx();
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

export function DrawerPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function DrawerOverlay(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("bg-black/50", props.class, props.className)}>{props.children}</View>;
}

export function DrawerClose(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = DrawerCtx();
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

export function DrawerContent(props: { class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  const ctx = DrawerCtx();
  const insets = safeAreaInsets();
  const dialogTestID = props.testID ?? ctx.testID;
  return (
    <BaseDialog
      testID={dialogTestID}
      backdropTestID={dialogTestID ? `${dialogTestID}-backdrop` : undefined}
      open={ctx.open()}
      animation="fade"
      closeOnBackdropPress
      closeOnEscape
      closeOnSwipe
      onOpenChange={(e) => ctx.setOpen(e.open)}
      backdropClass="bg-black/50"
      class="mt-auto w-full"
    >
      <MotionSurface
        open={ctx.open}
        preset="sheet-bottom"
        style={{ paddingBottom: 24 + insets().bottom }}
        class={cn(
          "w-full gap-4 rounded-t-2xl border-t border-border bg-background px-6 pt-3 shadow-2xl",
          props.class,
          props.className,
        )}
      >
        <View class="mx-auto h-1.5 w-12 rounded-full bg-muted" />
        {props.children}
      </MotionSurface>
    </BaseDialog>
  );
}

export function DrawerHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class, props.className)}>{props.children}</View>;
}

export function DrawerTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-base font-semibold text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DrawerDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DrawerFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class, props.className)}>
      {props.children}
    </View>
  );
}
