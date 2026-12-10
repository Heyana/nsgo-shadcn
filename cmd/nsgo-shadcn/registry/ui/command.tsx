import type { JSX } from "nsgo";
import { context, effect, Scroll, signal, Text, View } from "nsgo";
import { Dialog as BaseDialog, Input as BaseInput } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";
import { Kbd } from "./kbd";

interface CommandCtxValue {
  query: () => string;
  setQuery: (q: string) => void;
}

const CommandCtx = context<CommandCtxValue>({
  query: () => "",
  setQuery: () => {},
});

export interface CommandEntry {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandDialogProps {
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: readonly CommandEntry[];
  placeholder?: string;
  testID?: string;
  children?: JSX.Element;
}

export function CommandDialog(props: CommandDialogProps) {
  const internalOpen = signal(Boolean(props.defaultOpen));
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internalOpen();
  const setOpen = (v: boolean) => {
    if (!v) query.set("");
    if (props.open === undefined) internalOpen.set(v);
    props.onOpenChange?.(v);
  };

  const query = signal("");
  const highlighted = signal(0);
  const filtered = () => {
    if (!props.items) return [];
    const q = query().trim().toLowerCase();
    if (!q) return props.items;
    return props.items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  };

  effect(() => {
    // Reset highlight whenever search query changes or dialog opens.
    query();
    if (isOpen()) highlighted.set(0);
  });

  useRovingKeyboard({
    active: () => isOpen() && props.items !== undefined,
    count: () => filtered().length,
    index: highlighted,
    setIndex: (i) => highlighted.set(i),
    when: "always",
    overModals: true,
    onActivate: (i) => {
      const item = filtered()[i];
      if (item) {
        item.onSelect();
        setOpen(false);
      }
    },
    onEscape: () => setOpen(false),
  });

  return (
    <BaseDialog
      testID={props.testID}
      backdropTestID={props.testID ? `${props.testID}-backdrop` : undefined}
      open={isOpen()}
      animation="fade"
      closeOnBackdropPress
      closeOnEscape
      onOpenChange={(e) => setOpen(e.open)}
      backdropClass="bg-black/45"
      class="mx-auto mt-20 w-[480px] max-w-[92%]"
    >
      <If
        when={props.items !== undefined}
        else={
          <Command class="w-full shadow-xl">{props.children}</Command>
        }
      >
        <MotionSurface open={isOpen} preset="dialog" class="w-full overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <View class="flex-row items-center gap-2 border-b border-border px-3 py-2">
            <Icon name="search" size={15} tone="muted" />
            <BaseInput
              testID={props.testID ? `${props.testID}-input` : undefined}
              value={query()}
              onChange={(e) => query.set(e.value)}
              placeholder={props.placeholder ?? "Type a command or search..."}
              class="h-9 flex-1 bg-transparent text-sm text-foreground"
            />
          </View>

          <Scroll class="max-h-72">
            <View role="listbox" class="gap-1 p-2">
              <If
                when={filtered().length > 0}
                else={
                  <Text class="py-6 text-center text-sm text-muted-foreground">
                    No results found.
                  </Text>
                }
              >
                <Each of={filtered()} key={(item) => item.id}>
                  {(item, idx) => (
                    <View
                      testID={`cmd-item-${item().id}`}
                      role="option"
                      focusable
                      focusVisibleStyle={focusRingStyle()}
                      selected={highlighted() === idx()}
                      accessibilityState={{ selected: highlighted() === idx() }}
                      onMouseEnter={() => highlighted.set(idx())}
                      onPress={() => {
                        item().onSelect();
                        setOpen(false);
                      }}
                      class={cn(
                        "flex-row items-center justify-between rounded-lg px-3 py-2 transition-colors active:scale-[0.99]",
                        highlighted() === idx() ? "bg-muted" : "hover:bg-muted",
                      )}
                    >
                      <View class="flex-row items-center gap-2">
                        <Text class="text-[11px] font-medium text-muted-foreground">
                          {item().group}
                        </Text>
                        <Text class="text-sm text-popover-foreground">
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
      </If>
    </BaseDialog>
  );
}

export function Command(props: { class?: string; className?: string; children?: JSX.Element }) {
  const query = signal("");
  return (
    <CommandCtx.Provider value={{ query, setQuery: (q) => query.set(q) }}>
      <View class={cn("w-full overflow-hidden rounded-xl border border-border bg-popover shadow-md", props.class, props.className)}>
        {props.children}
      </View>
    </CommandCtx.Provider>
  );
}

export function CommandInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string; className?: string }) {
  const ctx = CommandCtx();
  const val = () => (props.value !== undefined ? resolve(props.value) : ctx.query());
  return (
    <View class="flex-row items-center gap-2 border-b border-border px-3 py-2">
      <Icon name="search" size={15} tone="muted" />
      <BaseInput
        value={val()}
        placeholder={props.placeholder ?? "Type a command or search..."}
        onChange={(e) => {
          ctx.setQuery(e.value);
          props.onChange?.(e.value);
        }}
        class={cn("h-8 flex-1 bg-transparent text-sm text-foreground", props.class, props.className)}
      />
    </View>
  );
}

export function CommandList(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <Scroll role="listbox" class={cn("max-h-72 p-1.5", props.class, props.className)}>{props.children}</Scroll>;
}

export function CommandEmpty(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("items-center py-6", props.class, props.className)}>
      <Text class="text-sm text-muted-foreground">{props.children ?? props.text ?? "No results found."}</Text>
    </View>
  );
}

export function CommandGroup(props: { heading?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View role="group" class={cn("gap-0.5 py-1", props.class, props.className)}>
      <If when={Boolean(props.heading)}>
        <Text class="px-2 py-1 text-xs font-medium text-muted-foreground">{props.heading}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function CommandItem(props: {
  label?: string;
  value?: string;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = CommandCtx();
  const matches = () => {
    const q = ctx.query().trim().toLowerCase();
    if (!q) return true;
    const text = (props.value ?? props.label ?? "").toLowerCase();
    return text === "" || text.includes(q);
  };
  return (
    <If when={matches()}>
      <View
        role="option"
        focusable={!props.disabled}
        disabled={props.disabled}
        focusVisibleStyle={focusRingStyle()}
        accessibilityState={{ disabled: Boolean(props.disabled) }}
        onPress={() => {
          if (!props.disabled) props.onSelect?.();
        }}
        class={cn(
          "flex-row items-center justify-between rounded-md px-2.5 py-2 hover:bg-muted",
          props.disabled && "opacity-40",
          props.class,
          props.className,
        )}
      >
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-popover-foreground">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </If>
  );
}

export function CommandShortcut(props: { keys?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("ml-auto font-mono text-xs text-muted-foreground", props.class, props.className)}>
      {props.keys}
      {props.children}
    </Text>
  );
}

export function CommandSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("my-1 h-px w-full bg-border", props.class, props.className)} />;
}
