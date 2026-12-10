import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";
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

export interface AlertDialogProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  destructive?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  testID?: string;
}

export function AlertDialog(props: AlertDialogProps) {
  return (
    <Dialog
      testID={props.testID}
      open={props.open}
      onOpenChange={props.onOpenChange}
    >
      <DialogContent>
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
              props.onOpenChange?.(false);
            }}
          />
          <Button
            variant={props.destructive ? "destructive" : "default"}
            label={props.confirmText ?? "Continue"}
            onPress={() => {
              props.onConfirm?.();
              props.onOpenChange?.(false);
            }}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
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

export function AlertDialogTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return <View role="button" onPress={props.onPress} class={props.class}>{props.children}</View>;
}

export function AlertDialogPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function AlertDialogOverlay(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("bg-black/50", props.class)}>{props.children}</View>;
}

export function AlertDialogContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("w-full gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function AlertDialogHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1.5", props.class)}>{props.children}</View>;
}

export function AlertDialogFooter(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class)}>{props.children}</View>;
}

export function AlertDialogTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-lg font-semibold text-zinc-950 dark:text-zinc-50", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AlertDialogDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function AlertDialogMedia(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("size-10 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-900", props.class)}>
      {props.children}
    </View>
  );
}

export function AlertDialogAction(props: { label?: string; destructive?: boolean; onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <Button
      variant={props.destructive ? "destructive" : "default"}
      label={props.label}
      onPress={props.onPress}
      class={props.class}
    >
      {props.children}
    </Button>
  );
}

export function AlertDialogCancel(props: { label?: string; onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <Button variant="outline" label={props.label ?? "Cancel"} onPress={props.onPress} class={props.class}>
      {props.children}
    </Button>
  );
}
