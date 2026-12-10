import { View } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface ProgressProps {
  value: MaybeAccessor<number>;
  max?: number;
  class?: string;
  className?: string;
  indicatorClass?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Progress(props: ProgressProps) {
  const max = props.max ?? 100;
  const now = () => {
    const raw = resolve(props.value);
    return Math.max(0, Math.min(max, raw));
  };
  const pct = () => Math.round((now() / max) * 100);

  return (
    <View
      testID={props.testID}
      role="progressbar"
      accessibilityLabel={props.accessibilityLabel}
      accessibilityValue={{ min: 0, max, now: now(), text: `${pct()}%` }}
      class={cn(
        "h-2 w-full overflow-hidden rounded-full bg-secondary",
        props.class,
        props.className,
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
