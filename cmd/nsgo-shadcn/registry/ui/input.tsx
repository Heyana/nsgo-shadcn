import { Input as BaseInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

export interface InputProps {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  invalid?: MaybeAccessor<boolean>;
  masked?: boolean;
  onChange?: (value: string) => void;
  onSubmit?: (text: string) => void;
  class?: string;
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Input(props: InputProps) {
  const isInvalid = () => Boolean(resolve(props.invalid));
  const isDisabled = () => Boolean(resolve(props.disabled));
  const inputClass = () => {
    const theme = currentTheme();
    return cn(
      "h-9 w-full rounded-md border bg-background px-3 text-sm text-foreground transition-colors duration-150",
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
      value={props.value !== undefined ? resolve(props.value) : undefined}
      defaultValue={props.defaultValue}
      placeholder={props.placeholder}
      disabled={props.disabled !== undefined ? isDisabled() : undefined}
      masked={props.masked}
      focusVisibleStyle={focusRingStyle()}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityState={{ disabled: isDisabled(), invalid: isInvalid() }}
      onChange={(e) => props.onChange?.(e.value)}
      onSubmit={(e) => props.onSubmit?.(e.text)}
      class={inputClass()}
    />
  );
}
