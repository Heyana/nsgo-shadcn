import { Slider as BaseSlider } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface SliderProps {
  value: MaybeAccessor<number>;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  testID?: string;
}

export function Slider(props: SliderProps) {
  const min = props.min ?? 0;
  const max = props.max ?? 100;
  const step = props.step ?? 1;
  const isDisabled = () => Boolean(resolve(props.disabled));
  const current = () => {
    const raw = resolve(props.value);
    return Math.max(min, Math.min(max, raw));
  };

  return (
    <BaseSlider
      testID={props.testID}
      thumbTestID={props.testID ? `${props.testID}-thumb` : undefined}
      value={current()}
      min={min}
      max={max}
      step={step}
      disabled={isDisabled()}
      onChange={(e) => {
        const next = Array.isArray(e.value) ? e.value[0] : e.value;
        props.onValueChange?.(Math.round(next));
      }}
      class={cn("w-full", isDisabled() && "opacity-50", props.class)}
      trackClass="h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800"
      rangeClass={cn("h-1.5 rounded-full", currentTheme().primaryBg)}
      thumbClass="size-4 rounded-full border-2 border-zinc-900 bg-white shadow-sm dark:border-zinc-100 dark:bg-zinc-950"
    />
  );
}
