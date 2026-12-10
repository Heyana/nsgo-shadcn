import { Text, View } from "nsgo";
import { Input as BaseInput } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface InputOTPProps {
  value: MaybeAccessor<string>;
  onChange?: (value: string) => void;
  length?: number;
  placeholder?: string;
  class?: string;
  testID?: string;
}

export function InputOTP(props: InputOTPProps) {
  const length = props.length ?? 6;
  const indices = Array.from({ length }, (_, i) => i);
  const code = () => resolve(props.value).slice(0, length);

  return (
    <View testID={props.testID} class={cn("gap-2.5", props.class)}>
      <View class="flex-row items-center gap-1.5">
        <Each of={indices} key={(idx) => idx}>
          {(idx) => {
            const ch = () => code()[idx()] ?? "";
            const isActive = () => code().length === idx();
            return (
              <View class="flex-row items-center gap-1.5">
                <If when={length === 6 && idx() === 3}>
                  <Text class="px-0.5 text-sm font-semibold text-zinc-400">
                    -
                  </Text>
                </If>
                <View
                  class={cn(
                    "size-10 items-center justify-center rounded-md border bg-white transition-all dark:bg-zinc-950",
                    isActive()
                      ? "border-zinc-900 dark:border-zinc-100"
                      : "border-zinc-200 dark:border-zinc-800",
                  )}
                >
                  <Text class="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {ch() || (isActive() ? "|" : "")}
                  </Text>
                </View>
              </View>
            );
          }}
        </Each>
      </View>

      <BaseInput
        testID={props.testID ? `${props.testID}-input` : undefined}
        value={code()}
        maxLength={length}
        keyboardType="number-pad"
        placeholder={props.placeholder ?? `Enter ${length}-digit code`}
        onChange={(e) => {
          const digits = e.value.replace(/[^0-9a-zA-Z]/g, "").slice(0, length);
          props.onChange?.(digits);
        }}
        class={cn(
          "h-8 w-56 rounded-md border border-zinc-200 bg-white px-2.5 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
          currentTheme().ring,
        )}
      />
    </View>
  );
}
