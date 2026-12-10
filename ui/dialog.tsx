import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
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

export function DialogContent(props: {
  showCloseButton?: boolean;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = DialogCtx();
  return (
    <MotionSurface
      preset="dialog"
      testID={props.testID}
      class={cn(
        "relative w-full gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <If when={props.showCloseButton ?? true}>
        <View
          role="button"
          accessibilityLabel="Close dialog"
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

export interface GlobalModalConfig {
  title?: string;
  description?: string;
  render?: (close: () => void) => JSX.Element;
  closeOnBackdropPress?: boolean;
}

const activeGlobalModal = signal<GlobalModalConfig | null>(null);

export const modal = {
  open(config: GlobalModalConfig) {
    activeGlobalModal.set(config);
  },
  close() {
    activeGlobalModal.set(null);
  },
};

/**
 * Mount once near the root (alongside Toaster) to enable imperative modal.open(...) anywhere.
 */
export function ModalHost() {
  return (
    <Dialog
      testID="global-modal"
      open={() => activeGlobalModal() !== null}
      closeOnBackdropPress={activeGlobalModal()?.closeOnBackdropPress ?? true}
      onOpenChange={(open) => {
        if (!open) activeGlobalModal.set(null);
      }}
    >
      {() => {
        const cfg = activeGlobalModal();
        if (!cfg) return null;
        return (
          <DialogContent>
            <If when={Boolean(cfg.title) || Boolean(cfg.description)}>
              <DialogHeader>
                <If when={Boolean(cfg.title)}>
                  <DialogTitle text={cfg.title} />
                </If>
                <If when={Boolean(cfg.description)}>
                  <DialogDescription text={cfg.description} />
                </If>
              </DialogHeader>
            </If>
            {cfg.render?.(() => activeGlobalModal.set(null))}
          </DialogContent>
        );
      }}
    </Dialog>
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
