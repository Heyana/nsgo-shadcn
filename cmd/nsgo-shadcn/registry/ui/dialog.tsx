import { context, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

interface DialogContextValue {
  setOpen: (open: boolean) => void;
}

const DialogCtx = context<DialogContextValue>({ setOpen: () => {} });

export interface DialogProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  closeOnBackdropPress?: boolean;
  closeOnEscape?: boolean;
  testID?: string;
  children?: JSX.Element;
}

export function Dialog(props: DialogProps) {
  const setOpen = (v: boolean) => props.onOpenChange?.(v);
  return (
    <DialogCtx.Provider value={{ setOpen }}>
      <BaseDialog
        testID={props.testID}
        backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
        open={resolve(props.open)}
        animation="fade"
        closeOnBackdropPress={props.closeOnBackdropPress ?? true}
        closeOnEscape={props.closeOnEscape ?? true}
        onOpenChange={(e) => props.onOpenChange?.(e.open)}
        backdropClass="bg-black/50"
        class="mx-auto my-auto w-[440px] max-w-[92%]"
      >
        {props.children}
      </BaseDialog>
    </DialogCtx.Provider>
  );
}

export function DialogTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  const ctx = DialogCtx();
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

export function DialogPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function DialogOverlay(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("bg-black/50", props.class)}>{props.children}</View>;
}

export function DialogClose(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  const ctx = DialogCtx();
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

export function DialogContent(props: { class?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function DialogHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1.5", props.class)}>{props.children}</View>;
}

export function DialogTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text
      class={cn(
        "text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50",
        props.class,
      )}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function DialogDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DialogFooter(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class)}>
      {props.children}
    </View>
  );
}
