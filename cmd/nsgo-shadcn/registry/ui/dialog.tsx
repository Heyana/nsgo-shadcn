import { context, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

interface DialogContextValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  closeOnBackdropPress: boolean;
  closeOnEscape: boolean;
  testID?: string;
}

const DialogCtx = context<DialogContextValue>({
  open: () => false,
  setOpen: () => {},
  closeOnBackdropPress: true,
  closeOnEscape: true,
});

export interface DialogProps {
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnBackdropPress?: boolean;
  closeOnEscape?: boolean;
  testID?: string;
  children?: JSX.Element;
}

export function Dialog(props: DialogProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const setOpen = (v: boolean) => {
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };

  return (
    <DialogCtx.Provider
      value={{
        open: isOpen,
        setOpen,
        closeOnBackdropPress: props.closeOnBackdropPress ?? true,
        closeOnEscape: props.closeOnEscape ?? true,
        testID: props.testID,
      }}
    >
      {props.children}
    </DialogCtx.Provider>
  );
}

export function DialogTrigger(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = DialogCtx();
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

export function DialogPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function DialogOverlay(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("bg-black/50", props.class, props.className)}>{props.children}</View>;
}

export function DialogClose(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  const ctx = DialogCtx();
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

export function DialogContent(props: {
  showCloseButton?: boolean;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = DialogCtx();
  const dialogTestID = props.testID ?? ctx.testID;
  return (
    <BaseDialog
      testID={dialogTestID}
      backdropTestID={dialogTestID ? `${dialogTestID}-backdrop` : undefined}
      open={ctx.open()}
      animation="fade"
      closeOnBackdropPress={ctx.closeOnBackdropPress}
      closeOnEscape={ctx.closeOnEscape}
      onOpenChange={(e) => ctx.setOpen(e.open)}
      backdropClass="bg-black/50"
      class="mx-auto my-auto w-[440px] max-w-[92%]"
    >
      <MotionSurface
        open={ctx.open}
        preset="dialog"
        class={cn(
          "relative w-full gap-4 rounded-xl border border-border bg-background p-6 shadow-xl",
          props.class,
          props.className,
        )}
      >
        <If when={props.showCloseButton ?? true}>
          <View
            role="button"
            focusable
      focusVisibleStyle={focusRingStyle()}
            accessibilityLabel="Close dialog"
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
      <DialogContent>
        {() => {
          const cfg = activeGlobalModal();
          if (!cfg) return null;
          return (
            <>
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
            </>
          );
        }}
      </DialogContent>
    </Dialog>
  );
}

export function DialogHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1.5", props.class, props.className)}>{props.children}</View>;
}

export function DialogTitle(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text
      class={cn(
        "text-lg font-semibold tracking-tight text-foreground",
        props.class,
        props.className,
      )}
    >
      {props.text}
      {props.children}
    </Text>
  );
}

export function DialogDescription(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DialogFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center justify-end gap-2 pt-2", props.class, props.className)}>
      {props.children}
    </View>
  );
}
