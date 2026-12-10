import { Input as BaseInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface InputProps {
  value?: MaybeAccessor<string>;
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  invalid?: MaybeAccessor<boolean>;
  masked?: boolean;
  onChange?: (value: string) => void;
  onSubmit?: (text: string) => void;
  class?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Input(props: InputProps) {
  const inputClass = () => {
    const theme = currentTheme();
    const inv = Boolean(resolve(props.invalid));
    const dis = Boolean(resolve(props.disabled));
    return cn(
      "h-9 w-full rounded-md border bg-white px-3 text-sm text-zinc-950 transition-colors duration-150 dark:bg-zinc-950 dark:text-zinc-50",
      inv
        ? "border-red-500 focus:border-red-600 dark:border-red-500"
        : `border-zinc-200 dark:border-zinc-800 ${theme.ring}`,
      dis && "opacity-50",
      props.class,
    );
  };

  return (
    <BaseInput
      testID={props.testID}
      value={props.value !== undefined ? resolve(props.value) : undefined}
      placeholder={props.placeholder}
      disabled={props.disabled !== undefined ? resolve(props.disabled) : undefined}
      masked={props.masked}
      accessibilityLabel={props.accessibilityLabel}
      onChange={(e) => props.onChange?.(e.value)}
      onSubmit={(e) => props.onSubmit?.(e.text)}
      class={inputClass()}
    />
  );
}
