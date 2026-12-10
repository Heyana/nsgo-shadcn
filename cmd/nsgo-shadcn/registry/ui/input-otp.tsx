import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { OtpInput as BaseOtpInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

export interface InputOTPProps {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  length?: number;
  groups?: number;
  masked?: boolean;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
}

export function InputOTP(props: InputOTPProps) {
  const length = props.length ?? 6;
  const internal = signal(props.defaultValue ?? "");
  const code = () =>
    (props.value !== undefined ? resolve(props.value) : internal()).slice(0, length);
  const isDisabled = () => Boolean(resolve(props.disabled));

  return (
    <BaseOtpInput
      testID={props.testID}
      length={length}
      groups={props.groups ?? (length === 6 ? 2 : 1)}
      value={code()}
      masked={props.masked}
      disabled={props.disabled !== undefined ? isDisabled() : undefined}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ disabled: isDisabled() }}
      onChange={(e) => {
        if (props.value === undefined) internal.set(e.value);
        props.onChange?.(e.value);
      }}
      onComplete={(e) => props.onComplete?.(e.value)}
      class={cn("flex-row items-center gap-3", props.class, props.className)}
      groupClass="flex-row items-center gap-1.5"
      cellClass={cn(
        "size-10 items-center justify-center rounded-md border border-input bg-background font-mono text-base font-semibold text-foreground shadow-xs",
        currentTheme().ring,
      )}
      caretClass={currentTheme().primaryBg}
    />
  );
}

export function InputOTPGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1.5", props.class, props.className)}>{props.children}</View>;
}

export function InputOTPSlot(props: { char?: string; active?: boolean; class?: string; className?: string }) {
  return (
    <View
      class={cn(
        "size-10 items-center justify-center rounded-md border bg-background",
        props.active
          ? "border-primary"
          : "border-input",
        props.class,
        props.className,
      )}
    >
      <Text class="font-mono text-sm font-semibold text-foreground">
        {props.char ?? ""}
      </Text>
    </View>
  );
}

export function InputOTPSeparator(props: { class?: string; className?: string }) {
  return (
    <View class={cn("px-1 items-center justify-center", props.class, props.className)}>
      <Text class="text-sm text-muted-foreground">-</Text>
    </View>
  );
}
