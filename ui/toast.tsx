import { LayoutAnimation, signal, Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export type ToastVariant = "default" | "success" | "destructive";

export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
  closing?: boolean;
}

let nextToastId = 1;
const toasts = signal<ToastItem[]>([]);

export function toast(options: {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}): number {
  const id = nextToastId++;
  LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
  toasts.update((list) => [
    ...list.slice(-3),
    {
      id,
      title: options.title,
      description: options.description,
      variant: options.variant ?? "default",
      closing: false,
    },
  ]);
  const ms = options.durationMs ?? 3200;
  if (ms > 0) {
    setTimeout(() => dismissToast(id), ms);
  }
  return id;
}

export function dismissToast(id: number) {
  let alreadyClosing = true;
  toasts.update((list) =>
    list.map((t) => {
      if (t.id === id && !t.closing) {
        alreadyClosing = false;
        return { ...t, closing: true };
      }
      return t;
    }),
  );
  if (alreadyClosing) return;
  setTimeout(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    toasts.update((list) => list.filter((t) => t.id !== id));
  }, 160);
}

export function Toaster(props: { class?: string; className?: string }) {
  return (
    <If when={toasts().length > 0}>
      <View
        testID="toaster"
        role="region"
        accessibilityLiveRegion="polite"
        style={{ pointerEvents: "box-none" }}
        class={cn(
          "absolute bottom-4 right-4 z-50 w-80 max-w-full gap-2",
          props.class,
          props.className,
        )}
      >
        <Each of={toasts()} key={(t) => t.id}>
          {(item) => (
            <MotionSurface
              open={() => !item().closing}
              preset="toast"
              role="status"
              testID={`toast-${item().id}`}
              class={cn(
                "flex-row items-start justify-between gap-3 rounded-lg border p-3.5 shadow-lg",
                item().variant === "destructive"
                  ? "border-destructive bg-destructive"
                  : item().variant === "success"
                    ? "border-success/40 bg-card"
                    : "border-border bg-card",
              )}
            >
              <View class="flex-1 gap-0.5">
                <Text
                  class={cn(
                    "text-sm font-semibold",
                    item().variant === "destructive"
                      ? "text-white"
                      : "text-card-foreground",
                  )}
                >
                  {item().title}
                </Text>
                <If when={Boolean(item().description)}>
                  <Text
                    class={cn(
                      "text-xs",
                      item().variant === "destructive"
                        ? "text-white/85"
                        : "text-muted-foreground",
                    )}
                  >
                    {item().description}
                  </Text>
                </If>
              </View>
              <View
                role="button"
                focusable
                focusVisibleStyle={focusRingStyle()}
                accessibilityLabel="Dismiss toast"
                onPress={() => dismissToast(item().id)}
                class="size-6 items-center justify-center rounded hover:bg-muted/50"
              >
                <Icon
                  name="x"
                  size={13}
                  tone={item().variant === "destructive" ? "inverted" : "muted"}
                />
              </View>
            </MotionSurface>
          )}
        </Each>
      </View>
    </If>
  );
}
