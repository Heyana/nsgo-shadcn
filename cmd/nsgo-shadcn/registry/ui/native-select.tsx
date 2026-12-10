import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, type MaybeAccessor } from "../lib/utils";
import { Select } from "./select";

export interface NativeSelectOptionItem {
  value: string;
  label: string;
}

export interface NativeSelectProps {
  value?: MaybeAccessor<string>;
  options?: readonly NativeSelectOptionItem[];
  placeholder?: string;
  onValueChange?: (value: string) => void;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function NativeSelect(props: NativeSelectProps) {
  if (props.options && props.options.length > 0) {
    return (
      <Select
        testID={props.testID}
        value={props.value ?? props.options[0].value}
        options={props.options}
        placeholder={props.placeholder}
        onValueChange={props.onValueChange}
        class={props.class}
      />
    );
  }
  return (
    <View
      testID={props.testID}
      class={cn(
        "h-9 w-full flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function NativeSelectOption(props: { value: string; label?: string; children?: JSX.Element }) {
  return (
    <Text class="text-sm text-zinc-900 dark:text-zinc-100">
      {props.label ?? props.value}
      {props.children}
    </Text>
  );
}

export function NativeSelectOptGroup(props: { label: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("gap-1 py-1", props.class)}>
      <Text class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">{props.label}</Text>
      {props.children}
    </View>
  );
}
