import type { JSX } from "nsgo";
import { Scroll, signal, Text, View } from "nsgo";
import { Input as BaseInput, Popover as BasePopover } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

export interface ComboboxProps {
  value: MaybeAccessor<string>;
  onValueChange?: (value: string) => void;
  options: readonly ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  class?: string;
  testID?: string;
}

export function Combobox(props: ComboboxProps) {
  const open = signal(false);
  const query = signal("");
  const current = () => resolve(props.value);
  const selected = () => props.options.find((o) => o.value === current());

  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.options;
    return props.options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.description?.toLowerCase().includes(q) ?? false),
    );
  };

  return (
    <BasePopover
      testID={props.testID ? `${props.testID}-popover` : undefined}
      open={open()}
      onPress
      placement="bottom"
      align="start"
      offset={6}
      closeOnPressOutside
      closeOnEscape
      onOpenChange={(e) => {
        if (!e.open) query.set("");
        open.set(e.open);
      }}
      popupClass="w-72 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-950"
      trigger={
        <View
          testID={props.testID}
          role="button"
          class={cn(
            "h-9 w-full flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 shadow-xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900",
            props.class,
          )}
        >
          <Text
            class={cn(
              "text-sm",
              selected()
                ? "text-zinc-950 dark:text-zinc-50"
                : "text-zinc-400 dark:text-zinc-500",
            )}
          >
            {selected()?.label ?? props.placeholder ?? "Select item..."}
          </Text>
          <Icon name="chevrons-up-down" size={14} tone="muted" />
        </View>
      }
    >
      <MotionSurface preset="popover" class="w-full">
        <View class="flex-row items-center gap-2 border-b border-zinc-200 px-3 py-1.5 dark:border-zinc-800">
          <Icon name="search" size={14} tone="muted" />
          <BaseInput
            testID={props.testID ? `${props.testID}-search` : undefined}
            value={query()}
            onChange={(e) => query.set(e.value)}
            placeholder={props.searchPlaceholder ?? "Search options..."}
            class="h-8 flex-1 bg-transparent text-sm text-zinc-950 dark:text-zinc-50"
          />
        </View>
        <Scroll class="max-h-60">
          <View class="gap-0.5 p-1">
            <If
              when={filtered().length > 0}
              else={
                <Text class="py-5 text-center text-xs text-zinc-400">
                  {props.emptyText ?? "No matching option."}
                </Text>
              }
            >
              <Each of={filtered()} key={(opt) => opt.value}>
                {(opt) => {
                  const isSel = () => current() === opt().value;
                  return (
                    <View
                      testID={props.testID ? `${props.testID}-opt-${opt().value}` : undefined}
                      onPress={() => {
                        props.onValueChange?.(opt().value);
                        query.set("");
                        open.set(false);
                      }}
                      class={cn(
                        "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
                        isSel()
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
                      <If when={isSel()}>
                        <Icon name="check" size={14} />
                      </If>
                    </View>
                  );
                }}
              </Each>
            </If>
          </View>
        </Scroll>
      </MotionSurface>
    </BasePopover>
  );
}

export function ComboboxTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onPress} class={cn("flex-row items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function ComboboxValue(props: { value?: string; placeholder?: string; class?: string }) {
  return (
    <Text class={cn("text-sm", props.value ? "text-zinc-950 dark:text-zinc-50" : "text-zinc-400 dark:text-zinc-500", props.class)}>
      {props.value || props.placeholder || "Select..."}
    </Text>
  );
}

export function ComboboxInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string }) {
  return (
    <BaseInput
      value={props.value !== undefined ? resolve(props.value) : ""}
      placeholder={props.placeholder ?? "Search..."}
      onChange={(e) => props.onChange?.(e.value)}
      class={cn("h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50", props.class)}
    />
  );
}

export function ComboboxContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("w-full gap-1 rounded-lg border border-zinc-200 bg-white p-1 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function ComboboxList(props: { class?: string; children?: JSX.Element }) {
  return <Scroll class={cn("max-h-60 gap-0.5", props.class)}>{props.children}</Scroll>;
}

export function ComboboxEmpty(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("items-center py-6", props.class)}>
      <Text class="text-xs text-zinc-400">{props.children ?? props.text ?? "No results found."}</Text>
    </View>
  );
}

export function ComboboxGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5 py-1", props.class)}>{props.children}</View>;
}

export function ComboboxLabel(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-medium text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function ComboboxItem(props: { label?: string; selected?: boolean; onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View role="button" onPress={props.onPress} class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>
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

export function ComboboxSeparator(props: { class?: string }) {
  return <View class={cn("my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function ComboboxCollection(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function ComboboxChips(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row flex-wrap items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function ComboboxChip(props: { label?: string; onRemove?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1 rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
      <If when={Boolean(props.onRemove)}>
        <View role="button" onPress={props.onRemove} class="p-0.5">
          <Icon name="x" size={11} tone="muted" />
        </View>
      </If>
    </View>
  );
}

export function ComboboxChipsInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string }) {
  return (
    <BaseInput
      value={props.value !== undefined ? resolve(props.value) : ""}
      placeholder={props.placeholder ?? "Add..."}
      onChange={(e) => props.onChange?.(e.value)}
      class={cn("h-6 min-w-16 flex-1 bg-transparent text-xs text-zinc-950 dark:text-zinc-50", props.class)}
    />
  );
}
