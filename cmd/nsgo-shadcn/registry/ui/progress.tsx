import { View } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface ProgressProps {
  value: MaybeAccessor<number>;
  max?: number;
  class?: string;
  indicatorClass?: string;
  testID?: string;
}

export function Progress(props: ProgressProps) {
  const max = props.max ?? 100;
  const pct = () => {
    const raw = resolve(props.value);
    const clamped = Math.max(0, Math.min(max, raw));
    return Math.round((clamped / max) * 100);
  };

  return (
    <View
      testID={props.testID}
      class={cn(
        "h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
        props.class,
      )}
    >
      <View
        class={cn(
          "h-full rounded-full transition-all duration-300 ease-out",
          currentTheme().primaryBg,
          props.indicatorClass,
        )}
        style={{ width: `${pct()}%` }}
      />
    </View>
  );
}
