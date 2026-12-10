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
