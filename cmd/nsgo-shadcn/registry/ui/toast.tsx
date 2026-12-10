import { LayoutAnimation, signal, Text, View } from "nsgo";
import { cn } from "../lib/utils";

export type ToastVariant = "default" | "success" | "destructive";

export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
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
    },
  ]);
  const ms = options.durationMs ?? 3200;
  if (ms > 0) {
    setTimeout(() => dismissToast(id), ms);
  }
  return id;
}

export function dismissToast(id: number) {
  LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
  toasts.update((list) => list.filter((t) => t.id !== id));
}

export function Toaster(props: { class?: string }) {
  return (
    <If when={toasts().length > 0}>
      <View
        testID="toaster"
        class={cn(
          "absolute bottom-4 right-4 z-50 w-80 max-w-full gap-2",
          props.class,
        )}
      >
        <Each of={toasts()} key={(t) => t.id}>
          {(item) => (
            <View
              testID={`toast-${item().id}`}
              class={cn(
                "flex-row items-start justify-between gap-3 rounded-lg border p-3.5 shadow-lg",
                item().variant === "destructive"
                  ? "border-red-300 bg-red-600 dark:border-red-800"
                  : item().variant === "success"
                    ? "border-emerald-200 bg-white dark:border-emerald-800 dark:bg-zinc-950"
                    : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
              )}
            >
              <View class="flex-1 gap-0.5">
                <Text
                  class={cn(
                    "text-sm font-semibold",
                    item().variant === "destructive"
                      ? "text-white"
                      : "text-zinc-950 dark:text-zinc-50",
                  )}
                >
                  {item().title}
                </Text>
                <If when={Boolean(item().description)}>
                  <Text
                    class={cn(
                      "text-xs",
                      item().variant === "destructive"
                        ? "text-red-100"
                        : "text-zinc-500 dark:text-zinc-400",
                    )}
                  >
                    {item().description}
                  </Text>
                </If>
              </View>
              <View
                onPress={() => dismissToast(item().id)}
                class="rounded px-1.5 py-0.5 hover:bg-black/10"
              >
                <Text
                  class={cn(
                    "text-xs font-medium",
                    item().variant === "destructive"
                      ? "text-white/90"
                      : "text-zinc-400",
                  )}
                >
                  ✕
                </Text>
              </View>
            </View>
          )}
        </Each>
      </View>
    </If>
  );
}
