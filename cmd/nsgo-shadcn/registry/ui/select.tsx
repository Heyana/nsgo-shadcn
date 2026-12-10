import type { JSX } from "nsgo";
import { Scroll, signal, Text, View } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, useSpringValue } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface SelectProps {
  value: MaybeAccessor<string>;
  onValueChange?: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  testID?: string;
}

export function Select(props: SelectProps) {
  const open = signal(false);
  const current = () => resolve(props.value);
  const selectedOption = () =>
    props.options.find((opt) => opt.value === current());
  const isDisabled = () => Boolean(resolve(props.disabled));
  const chevronSpin = useSpringValue(() => (open() ? 1 : 0), { stiffness: 400, damping: 28 });
  const chevronRotate = chevronSpin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

  return (
    <BasePopover
      testID={props.testID ? `${props.testID}-popover` : undefined}
      open={open()}
      disabled={isDisabled()}
      onPress
      placement="bottom"
      align="start"
      offset={6}
      closeOnPressOutside
      closeOnEscape
      onOpenChange={(e) => open.set(e.open)}
      popupClass="w-64 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-950"
      trigger={
        <View
          testID={props.testID}
          role="button"
          class={cn(
            "h-9 w-full flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900",
            isDisabled() && "opacity-50",
            props.class,
          )}
        >
          <Text
            class={cn(
              "text-sm",
              selectedOption()
                ? "text-zinc-950 dark:text-zinc-50"
                : "text-zinc-400 dark:text-zinc-500",
            )}
          >
            {selectedOption()?.label ?? props.placeholder ?? "Select an option"}
          </Text>
          <Icon name="chevron-down" size={14} tone="muted" rotate={chevronRotate} />
        </View>
      }
    >
      <MotionSurface preset="popover">
        <Scroll class="max-h-64">
          <View class="gap-0.5 p-1">
            <Each of={props.options} key={(opt) => opt.value}>
              {(opt) => {
                const isSelected = () => current() === opt().value;
                return (
                  <View
                    testID={props.testID ? `${props.testID}-opt-${opt().value}` : undefined}
                    onPress={() => {
                      props.onValueChange?.(opt().value);
                      open.set(false);
                    }}
                    class={cn(
                      "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
                      isSelected()
                        ? "bg-zinc-100 dark:bg-zinc-800"
                        : "hover:bg-zinc-100/70 dark:hover:bg-zinc-800/60",
                    )}
                  >
                    <View class="gap-0.5">
                      <Text class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {opt().label}
                      </Text>
                      <If when={Boolean(opt().description)}>
                        <Text class="text-xs text-zinc-500 dark:text-zinc-400">
                          {opt().description}
                        </Text>
                      </If>
                    </View>
                    <If when={isSelected()}>
                      <Icon name="check" size={14} />
                    </If>
                  </View>
                );
              }}
            </Each>
          </View>
        </Scroll>
      </MotionSurface>
    </BasePopover>
  );
}

export function SelectTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onPress} class={cn("h-9 flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function SelectValue(props: { value?: string; placeholder?: string; class?: string }) {
  return (
    <Text class={cn("text-sm", props.value ? "text-zinc-950 dark:text-zinc-50" : "text-zinc-400 dark:text-zinc-500", props.class)}>
      {props.value || props.placeholder || "Select an option"}
    </Text>
  );
}

export function SelectContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <MotionSurface preset="popover" class={cn("min-w-44 gap-0.5 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </MotionSurface>
  );
}

export function SelectGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5 py-0.5", props.class)}>{props.children}</View>;
}

export function SelectLabel(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-medium text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function SelectItem(props: { label?: string; selected?: boolean; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onSelect} class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
      <If when={Boolean(props.selected)}>
        <Icon name="check" size={14} />
      </If>
    </View>
  );
}

export function SelectSeparator(props: { class?: string }) {
  return <View class={cn("my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function SelectScrollUpButton(props: { class?: string }) {
  return (
    <View class={cn("items-center py-0.5", props.class)}>
      <Icon name="chevron-up" size={12} tone="muted" />
    </View>
  );
}

export function SelectScrollDownButton(props: { class?: string }) {
  return (
    <View class={cn("items-center py-0.5", props.class)}>
      <Icon name="chevron-down" size={12} tone="muted" />
    </View>
  );
}
