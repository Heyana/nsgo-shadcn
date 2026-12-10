import { Input as BaseInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

export interface TextareaProps {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  invalid?: MaybeAccessor<boolean>;
  onChange?: (value: string) => void;
  class?: string;
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Textarea(props: TextareaProps) {
  const isInvalid = () => Boolean(resolve(props.invalid));
  const isDisabled = () => Boolean(resolve(props.disabled));
  const areaClass = () => {
    const theme = currentTheme();
    return cn(
      "min-h-20 w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground transition-colors duration-150",
      isInvalid()
        ? "border-destructive focus:border-destructive"
        : `border-input ${theme.ring}`,
      isDisabled() && "opacity-50",
      props.class,
      props.className,
    );
  };

  return (
    <BaseInput
      testID={props.testID}
      multiline
      value={props.value !== undefined ? resolve(props.value) : undefined}
      defaultValue={props.defaultValue}
      placeholder={props.placeholder}
      disabled={props.disabled !== undefined ? isDisabled() : undefined}
      focusVisibleStyle={focusRingStyle()}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityState={{ disabled: isDisabled(), invalid: isInvalid() }}
      onChange={(e) => props.onChange?.(e.value)}
      class={areaClass()}
    />
  );
}
