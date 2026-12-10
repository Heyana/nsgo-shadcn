import { Text, View } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface SliderProps {
  value: MaybeAccessor<number>;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  disabled?: MaybeAccessor<boolean>;
  showControls?: boolean;
  class?: string;
  testID?: string;
}

export function Slider(props: SliderProps) {
  const min = props.min ?? 0;
  const max = props.max ?? 100;
  const step = props.step ?? 5;
  const isDisabled = () => Boolean(resolve(props.disabled));

  const current = () => {
    const raw = resolve(props.value);
    return Math.max(min, Math.min(max, raw));
  };

  const pct = () => {
    if (max <= min) return 0;
    return Math.round(((current() - min) / (max - min)) * 100);
  };

  const nudge = (delta: number) => {
    if (isDisabled()) return;
    const next = Math.max(min, Math.min(max, current() + delta));
    props.onValueChange?.(next);
  };

  const stops = [0, 25, 50, 75, 100];

  return (
    <View
      testID={props.testID}
      class={cn("w-full gap-2", isDisabled() && "opacity-50", props.class)}
    >
      <View class="flex-row items-center gap-2.5">
        <If when={props.showControls !== false}>
          <View
            testID={props.testID ? `${props.testID}-dec` : undefined}
            role="button"
            onPress={() => nudge(-step)}
            class="size-7 items-center justify-center rounded-md border border-zinc-200 bg-white hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800"
          >
            <Text class="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
              −
            </Text>
          </View>
        </If>

        <View class="relative h-5 flex-1 justify-center">
          <View class="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <View
              class={cn(
                "h-full rounded-full transition-all duration-150",
                currentTheme().primaryBg,
              )}
              style={{ width: `${pct()}%` }}
            />
          </View>
          {/* Quick interactive stop rail */}
          <View class="absolute inset-0 flex-row items-center justify-between">
            <Each of={stops} key={(s) => s}>
              {(s) => {
                const targetVal = Math.round(min + ((max - min) * s()) / 100);
                const isThumbNear = () => Math.abs(pct() - s()) <= 12;
                return (
                  <View
                    onPress={() => {
                      if (!isDisabled()) props.onValueChange?.(targetVal);
                    }}
                    class="size-5 items-center justify-center"
                  >
                    <View
                      class={cn(
                        "rounded-full transition-all duration-150",
                        isThumbNear()
                          ? "size-4 border-2 border-zinc-900 bg-white shadow-sm dark:border-zinc-100 dark:bg-zinc-950"
                          : "size-1.5 bg-transparent hover:bg-zinc-400/50",
                      )}
                    />
                  </View>
                );
              }}
            </Each>
          </View>
        </View>

        <If when={props.showControls !== false}>
          <View
            testID={props.testID ? `${props.testID}-inc` : undefined}
            role="button"
            onPress={() => nudge(step)}
            class="size-7 items-center justify-center rounded-md border border-zinc-200 bg-white hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800"
          >
            <Text class="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
              +
            </Text>
          </View>
        </If>
      </View>
    </View>
  );
}
