import { signal, Text, View } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { Calendar } from "./calendar";

export interface DatePickerProps {
  value: MaybeAccessor<string>;
  onValueChange?: (isoDate: string) => void;
  placeholder?: string;
  class?: string;
  testID?: string;
}

export function DatePicker(props: DatePickerProps) {
  const open = signal(false);
  const current = () => resolve(props.value);

  return (
    <View class="w-full">
      <View
        testID={props.testID}
        role="button"
        onPress={() => open.set(true)}
        class={cn(
          "h-9 w-full flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900",
          props.class,
        )}
      >
        <Text
          class={cn(
            "font-mono text-xs",
            current()
              ? "text-zinc-950 dark:text-zinc-50"
              : "text-zinc-400 dark:text-zinc-500",
          )}
        >
          {current() || (props.placeholder ?? "Pick a date")}
        </Text>
        <Text class="text-xs text-zinc-400">📅</Text>
      </View>

      <BaseDialog
        testID={props.testID ? `${props.testID}-dialog` : undefined}
        backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
        open={open()}
        animation="fade"
        closeOnBackdropPress
        closeOnEscape
        onOpenChange={(e) => open.set(e.open)}
        backdropClass="bg-black/30"
        class="self-center my-auto w-72 max-w-[92%]"
      >
        <Calendar
          testID={props.testID ? `${props.testID}-cal` : undefined}
          value={props.value}
          onValueChange={(iso) => {
            props.onValueChange?.(iso);
            open.set(false);
          }}
        />
      </BaseDialog>
    </View>
  );
}
