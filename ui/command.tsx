import type { JSX } from "nsgo";
import { cn } from "../lib/utils";
import { Scroll, signal, Text, View } from "nsgo";
import { Dialog as BaseDialog, Input as BaseInput } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface } from "../lib/motion";
import { resolve, type MaybeAccessor } from "../lib/utils";
import { Kbd } from "./kbd";

export interface CommandEntry {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandDialogProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  items: readonly CommandEntry[];
  placeholder?: string;
  testID?: string;
}

export function CommandDialog(props: CommandDialogProps) {
  const query = signal("");
  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.items;
    return props.items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  };

  return (
    <BaseDialog
      testID={props.testID}
      backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
      open={resolve(props.open)}
      animation="fade"
      closeOnBackdropPress
      closeOnEscape
      onOpenChange={(e) => {
        if (!e.open) query.set("");
        props.onOpenChange?.(e.open);
      }}
      backdropClass="bg-black/45"
      class="mx-auto mt-20 w-[480px] max-w-[92%]"
    >
      <MotionSurface preset="dialog" class="w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
        <View class="flex-row items-center gap-2 border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
          <Icon name="search" size={15} tone="muted" />
          <BaseInput
            testID={props.testID ? `${props.testID}-input` : undefined}
            value={query()}
            onChange={(e) => query.set(e.value)}
            placeholder={props.placeholder ?? "Type a command or search..."}
            class="h-9 flex-1 bg-transparent text-sm text-zinc-950 dark:text-zinc-50"
          />
        </View>

        <Scroll class="max-h-72">
          <View class="gap-1 p-2">
            <If
              when={filtered().length > 0}
              else={
                <Text class="py-6 text-center text-sm text-zinc-400">
                  No results found.
                </Text>
              }
            >
              <Each of={filtered()} key={(item) => item.id}>
                {(item) => (
                  <View
                    testID={`cmd-item-${item().id}`}
                    onPress={() => {
                      item().onSelect();
                      query.set("");
                      props.onOpenChange?.(false);
                    }}
                    class="flex-row items-center justify-between rounded-lg px-3 py-2 transition-colors hover:bg-zinc-100 active:scale-[0.99] dark:hover:bg-zinc-800"
                  >
                    <View class="flex-row items-center gap-2">
                      <Text class="text-[11px] font-medium text-zinc-400">
                        {item().group}
                      </Text>
                      <Text class="text-sm text-zinc-900 dark:text-zinc-100">
                        {item().label}
                      </Text>
                    </View>
                    <If when={Boolean(item().shortcut)}>
                      <Kbd keys={item().shortcut!} />
                    </If>
                  </View>
                )}
              </Each>
            </If>
          </View>
        </Scroll>
      </MotionSurface>
    </BaseDialog>
  );
}

export function Command(props: { class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("w-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function CommandInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string }) {
  return (
    <View class="flex-row items-center gap-2 border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
      <Icon name="search" size={15} tone="muted" />
      <BaseInput
        value={props.value !== undefined ? resolve(props.value) : ""}
        placeholder={props.placeholder ?? "Type a command or search..."}
        onChange={(e) => props.onChange?.(e.value)}
        class={cn("h-8 flex-1 bg-transparent text-sm text-zinc-950 dark:text-zinc-50", props.class)}
      />
    </View>
  );
}

export function CommandList(props: { class?: string; children?: JSX.Element }) {
  return <Scroll class={cn("max-h-72 p-1.5", props.class)}>{props.children}</Scroll>;
}

export function CommandEmpty(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("items-center py-6", props.class)}>
      <Text class="text-sm text-zinc-500 dark:text-zinc-400">{props.children ?? props.text ?? "No results found."}</Text>
    </View>
  );
}

export function CommandGroup(props: { heading?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("gap-0.5 py-1", props.class)}>
      <If when={Boolean(props.heading)}>
        <Text class="px-2 py-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">{props.heading}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function CommandItem(props: { label?: string; onSelect?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View
      role="button"
      onPress={props.onSelect}
      class={cn("flex-row items-center justify-between rounded-md px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function CommandShortcut(props: { keys?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("ml-auto font-mono text-xs text-zinc-400 dark:text-zinc-500", props.class)}>
      {props.keys}
      {props.children}
    </Text>
  );
}

export function CommandSeparator(props: { class?: string }) {
  return <View class={cn("my-1 h-px w-full bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}
