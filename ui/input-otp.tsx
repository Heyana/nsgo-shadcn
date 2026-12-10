import { OtpInput as BaseOtpInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface InputOTPProps {
  value: MaybeAccessor<string>;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  length?: number;
  groups?: number;
  masked?: boolean;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  testID?: string;
}

export function InputOTP(props: InputOTPProps) {
  const length = props.length ?? 6;
  const code = () => resolve(props.value).slice(0, length);

  return (
    <BaseOtpInput
      testID={props.testID}
      length={length}
      groups={props.groups ?? (length === 6 ? 2 : 1)}
      value={code()}
      masked={props.masked}
      disabled={props.disabled !== undefined ? Boolean(resolve(props.disabled)) : undefined}
      onChange={(e) => props.onChange?.(e.value)}
      onComplete={(e) => props.onComplete?.(e.value)}
      class={cn("flex-row items-center gap-3", props.class)}
      groupClass="flex-row items-center gap-1.5"
      cellClass="size-10 items-center justify-center rounded-md border border-zinc-200 bg-white font-mono text-base font-semibold text-zinc-950 shadow-xs focus:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-100"
      caretClass="bg-zinc-900 dark:bg-zinc-100"
    />
  );
}
