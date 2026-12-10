import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, resolve } from "../lib/utils";
import { AlertDialog as NativeAlertDialog } from "nsgo/base";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./dialog";
import type { MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface AlertDialogCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
}

const AlertDialogCtx = context<AlertDialogCtxValue>({
  open: () => false,
  setOpen: () => {},
});

export interface AlertDialogProps {
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  destructive?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  testID?: string;
  children?: JSX.Element;
}

export function AlertDialog(props: AlertDialogProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const setOpen = (v: boolean) => {
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };

  if (props.children !== undefined && props.title === undefined) {
    return (
      <AlertDialogCtx.Provider value={{ open: isOpen, setOpen }}>
        <Dialog
          testID={props.testID}
          open={isOpen}
          onOpenChange={setOpen}
          closeOnBackdropPress={false}
        >
          {props.children}
        </Dialog>
      </AlertDialogCtx.Provider>
    );
  }

  return (
    <AlertDialogCtx.Provider value={{ open: isOpen, setOpen }}>
      <Dialog
        testID={props.testID}
        open={isOpen}
        onOpenChange={setOpen}
        closeOnBackdropPress={false}
      >
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle text={props.title} />
            <If when={Boolean(props.description)}>
              <DialogDescription text={props.description} />
            </If>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              label={props.cancelText ?? "Cancel"}
              onPress={() => {
                props.onCancel?.();
                setOpen(false);
              }}
            />
            <Button
              variant={props.destructive ? "destructive" : "default"}
              label={props.confirmText ?? "Continue"}
              onPress={() => {
                props.onConfirm?.();
                setOpen(false);
              }}
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AlertDialogCtx.Provider>
  );
}

/**
 * Imperative native platform AlertDialog helper backed by nsgo/base AlertDialog.
 */
export async function confirmNativeAlert(options: {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}): Promise<boolean> {
  const picked = await NativeAlertDialog.show({
    title: options.title,
    description: options.description,
    actions: [
      { id: "cancel", label: options.cancelLabel ?? "Cancel", role: "cancel" },
      {
        id: "confirm",
        label: options.confirmLabel ?? "Continue",
        role: options.destructive ? "destructive" : "default",
      },
    ],
  });
  return picked === "confirm";
}

export function AlertDialogTrigger(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = AlertDialogCtx();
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

export function AlertDialogPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function AlertDialogOverlay(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("bg-black/50", props.class, props.className)}>{props.children}</View>;
}

export function AlertDialogContent(props: { class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  return (
    <DialogContent showCloseButton={false} testID={props.testID} class={cn(props.class, props.className)}>
      {props.children}
    </DialogContent>
  );
}

export function AlertDialogHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1.5", props.class, props.className)}>{props.children}</View>;
}

export function AlertDialogFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class, props.className)}>{props.children}</View>;
}

export function AlertDialogTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-lg font-semibold text-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AlertDialogDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AlertDialogMedia(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("size-10 items-center justify-center rounded-lg bg-muted", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function AlertDialogAction(props: { label?: string; destructive?: boolean; onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = AlertDialogCtx();
  return (
    <Button
      variant={props.destructive ? "destructive" : "default"}
      label={props.label}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(false);
      }}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </Button>
  );
}

export function AlertDialogCancel(props: { label?: string; onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = AlertDialogCtx();
  return (
    <Button
      variant="outline"
      label={props.label ?? "Cancel"}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(false);
      }}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </Button>
  );
}
