import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, type MaybeAccessor } from "../lib/utils";
import { Select } from "./select";
import { focusRingStyle } from "../theme/tokens";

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
  className?: string;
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
        class={cn(props.class, props.className)}
      />
    );
  }
  return (
    <View
      testID={props.testID}
      role="combobox"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ disabled: false }}
      class={cn(
        "h-9 w-full flex-row items-center justify-between rounded-md border border-border bg-background px-3",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function NativeSelectOption(props: { value: string; label?: string; children?: JSX.Element }) {
  return (
    <Text class="text-sm text-foreground">
      {props.label ?? props.value}
      {props.children}
    </Text>
  );
}

export function NativeSelectOptGroup(props: { label: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("gap-1 py-1", props.class, props.className)}>
      <Text class="text-xs font-semibold text-muted-foreground">{props.label}</Text>
      {props.children}
    </View>
  );
}
