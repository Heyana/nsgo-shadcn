import { signal } from "nsgo";
import { Slider as BaseSlider } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import {currentTheme, focusRingStyle } from "../theme/tokens";

export interface SliderProps {
  value?: MaybeAccessor<number>;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Slider(props: SliderProps) {
  const min = props.min ?? 0;
  const max = props.max ?? 100;
  const step = props.step ?? 1;
  const internal = signal(props.defaultValue ?? min);
  const isDisabled = () => Boolean(resolve(props.disabled));
  const current = () => {
    const raw = props.value !== undefined ? resolve(props.value) : internal();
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
      accessibilityLabel={props.accessibilityLabel}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ disabled: isDisabled() }}
      accessibilityValue={{ min, max, now: current() }}
      onChange={(e) => {
        const next = Math.round(Array.isArray(e.value) ? e.value[0] : e.value);
        if (props.value === undefined) internal.set(next);
        props.onValueChange?.(next);
      }}
      class={cn("w-full", isDisabled() && "opacity-50", props.class, props.className)}
      trackClass="h-1.5 rounded-full bg-secondary"
      rangeClass={cn("h-1.5 rounded-full", currentTheme().primaryBg)}
      thumbClass="size-4 rounded-full border-2 border-primary bg-background shadow-sm"
    />
  );
}
