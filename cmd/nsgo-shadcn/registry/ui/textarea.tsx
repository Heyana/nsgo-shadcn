import { Input as BaseInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface TextareaProps {
  value?: MaybeAccessor<string>;
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  invalid?: MaybeAccessor<boolean>;
  onChange?: (value: string) => void;
  class?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Textarea(props: TextareaProps) {
  const areaClass = () => {
    const theme = currentTheme();
    const inv = Boolean(resolve(props.invalid));
    const dis = Boolean(resolve(props.disabled));
    return cn(
      "min-h-20 w-full rounded-md border bg-white px-3 py-2 text-sm text-zinc-950 transition-colors duration-150 dark:bg-zinc-950 dark:text-zinc-50",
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
      multiline
      value={props.value !== undefined ? resolve(props.value) : undefined}
      placeholder={props.placeholder}
      disabled={props.disabled !== undefined ? resolve(props.disabled) : undefined}
      accessibilityLabel={props.accessibilityLabel}
      onChange={(e) => props.onChange?.(e.value)}
      class={areaClass()}
    />
  );
}
