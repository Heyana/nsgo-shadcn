import { context, safeAreaInsets, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

interface DrawerContextValue {
  setOpen: (open: boolean) => void;
}

const DrawerCtx = context<DrawerContextValue>({ setOpen: () => {} });

export interface DrawerProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  testID?: string;
  children?: JSX.Element;
}

export function Drawer(props: DrawerProps) {
  const setOpen = (v: boolean) => props.onOpenChange?.(v);
  return (
    <DrawerCtx.Provider value={{ setOpen }}>
      <BaseDialog
        testID={props.testID}
        backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
        open={resolve(props.open)}
        animation="slide"
        closeOnBackdropPress
        closeOnEscape
        closeOnSwipe
        onOpenChange={(e) => props.onOpenChange?.(e.open)}
        backdropClass="bg-black/50"
        class="mt-auto w-full"
      >
        {props.children}
      </BaseDialog>
    </DrawerCtx.Provider>
  );
}

export function DrawerTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  const ctx = DrawerCtx();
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

export function DrawerPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function DrawerOverlay(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("bg-black/50", props.class)}>{props.children}</View>;
}

export function DrawerClose(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  const ctx = DrawerCtx();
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

export function DrawerContent(props: { class?: string; testID?: string; children?: JSX.Element }) {
  const insets = safeAreaInsets();
  return (
    <MotionSurface
      preset="sheet-bottom"
      testID={props.testID}
      style={{ paddingBottom: 24 + insets().bottom }}
      class={cn(
        "w-full gap-4 rounded-t-2xl border-t border-zinc-200 bg-white px-6 pt-3 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <View class="mx-auto h-1.5 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800" />
      {props.children}
    </MotionSurface>
  );
}

export function DrawerHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class)}>{props.children}</View>;
}

export function DrawerTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-base font-semibold text-zinc-950 dark:text-zinc-50", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DrawerDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DrawerFooter(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class)}>
      {props.children}
    </View>
  );
}
