import type { Align, JSX, Placement, YNode } from "nsgo";
import { context, effect, Overlay, Scroll, signal, Text, View } from "nsgo";
import { Input as BaseInput, Popover as BasePopover } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

interface ComboboxCtxValue {
  open: () => boolean;
  setOpen: (v: boolean) => void;
  value: () => string;
  selectValue: (val: string, label?: string) => void;
  selectedLabel: () => string | undefined;
  query: () => string;
  setQuery: (q: string) => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
}

const ComboboxCtx = context<ComboboxCtxValue>({
  open: () => false,
  setOpen: () => {},
  value: () => "",
  selectValue: () => {},
  selectedLabel: () => undefined,
  query: () => "",
  setQuery: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
});

export interface ComboboxProps {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  options?: readonly ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Combobox(props: ComboboxProps) {
  const internalOpen = signal(Boolean(props.defaultOpen));
  const internalValue = signal(props.defaultValue ?? "");
  const query = signal("");
  const labelMap = signal<Record<string, string>>({});
  const triggerNode = signal<YNode | null>(null);

  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internalOpen();
  const setOpen = (v: boolean) => {
    if (!v) query.set("");
    if (props.open === undefined) internalOpen.set(v);
    props.onOpenChange?.(v);
  };
  const current = () =>
    props.value !== undefined ? resolve(props.value) : internalValue();
  const isDisabled = () => Boolean(resolve(props.disabled));

  const selectValue = (val: string, label?: string) => {
    if (label) {
      labelMap.update((m) => ({ ...m, [val]: label }));
    }
    if (props.value === undefined) internalValue.set(val);
    props.onValueChange?.(val);
    setOpen(false);
  };

  const selected = () => props.options?.find((o) => o.value === current());
  const selectedLabel = () => {
    const opt = selected();
    if (opt) return opt.label;
    const cur = current();
    return cur ? (labelMap()[cur] ?? cur) : undefined;
  };

  const ctxValue: ComboboxCtxValue = {
    open: isOpen,
    setOpen,
    value: current,
    selectValue,
    selectedLabel,
    query,
    setQuery: (q) => query.set(q),
    triggerNode,
    setTriggerNode: (n) => triggerNode.set(n),
  };

  if (props.options === undefined) {
    return (
      <ComboboxCtx.Provider value={ctxValue}>
        <View testID={props.testID} class={cn("relative w-full", props.class, props.className)}>
          {props.children}
        </View>
      </ComboboxCtx.Provider>
    );
  }

  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.options!;
    return props.options!.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.description?.toLowerCase().includes(q) ?? false),
    );
  };

  const presence = usePresence(isOpen, 130);
  const highlighted = signal(0);

  effect(() => {
    query();
    if (isOpen()) highlighted.set(0);
  });

  useRovingKeyboard({
    active: () => isOpen() && props.options !== undefined,
    count: () => filtered().length,
    index: highlighted,
    setIndex: (i) => highlighted.set(i),
    when: "always",
    overModals: true,
    onActivate: (i) => {
      const opt = filtered()[i];
      if (opt) selectValue(opt.value, opt.label);
    },
    onEscape: () => setOpen(false),
  });

  return (
    <ComboboxCtx.Provider value={ctxValue}>
      <BasePopover
        testID={props.testID ? `${props.testID}-popover` : undefined}
        open={presence.mounted()}
        disabled={isDisabled()}
        onPress
        placement="bottom"
        align="start"
        offset={6}
        closeOnPressOutside
        closeOnEscape
        onOpenChange={(e) => setOpen(e.open)}
        popupClass="w-72 overflow-hidden rounded-lg border border-border bg-popover shadow-md"
        trigger={
          <View
            testID={props.testID}
            role="combobox"
            focusable={!isDisabled()}
            disabled={isDisabled()}
            focusVisibleStyle={focusRingStyle()}
            accessibilityState={{ expanded: isOpen(), disabled: isDisabled() }}
            class={cn(
              "h-9 w-full flex-row items-center justify-between rounded-md border border-input bg-background px-3 shadow-xs transition-colors hover:bg-muted/50",
              isDisabled() && "opacity-50",
              props.class,
              props.className,
            )}
          >
            <Text
              class={cn(
                "text-sm",
                selected()
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {selected()?.label ?? props.placeholder ?? "Select item..."}
            </Text>
            <Icon name="chevrons-up-down" size={14} tone="muted" />
          </View>
        }
      >
        <MotionSurface open={presence.visible} preset="popover" class="w-full">
          <View class="flex-row items-center gap-2 border-b border-border px-3 py-1.5">
            <Icon name="search" size={14} tone="muted" />
            <BaseInput
              testID={props.testID ? `${props.testID}-search` : undefined}
              value={query()}
              onChange={(e) => query.set(e.value)}
              placeholder={props.searchPlaceholder ?? "Search options..."}
              class="h-8 flex-1 bg-transparent text-sm text-foreground"
            />
          </View>
          <Scroll class="max-h-60">
            <View role="listbox" class="gap-0.5 p-1">
              <If
                when={filtered().length > 0}
                else={
                  <Text class="py-5 text-center text-xs text-muted-foreground">
                    {props.emptyText ?? "No matching option."}
                  </Text>
                }
              >
                <Each of={filtered()} key={(opt) => opt.value}>
                  {(opt, idx) => {
                    const isSel = () => current() === opt().value;
                    const isHighlighted = () => highlighted() === idx();
                    return (
                      <View
                        testID={props.testID ? `${props.testID}-opt-${opt().value}` : undefined}
                        role="option"
                        focusable
                        focusVisibleStyle={focusRingStyle()}
                        accessibilityState={{ selected: isSel() }}
                        onMouseEnter={() => highlighted.set(idx())}
                        onPress={() => selectValue(opt().value, opt().label)}
                        class={cn(
                          "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
                          isHighlighted() || isSel()
                            ? "bg-muted"
                            : "hover:bg-muted/70",
                        )}
                      >
                        <View class="gap-0.5">
                          <Text class="text-sm font-medium text-popover-foreground">
                            {opt().label}
                          </Text>
                          <If when={Boolean(opt().description)}>
                            <Text class="text-xs text-muted-foreground">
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
    </ComboboxCtx.Provider>
  );
}

export function ComboboxTrigger(props: { onPress?: () => void; class?: string; className?: string; children?: JSX.Element }) {
  const ctx = ComboboxCtx();
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      role="combobox"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(!ctx.open());
      }}
      class={cn("h-9 flex-row items-center justify-between rounded-md border border-input bg-background px-3 py-2", props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function ComboboxValue(props: { value?: string; placeholder?: string; class?: string; className?: string }) {
  const ctx = ComboboxCtx();
  const display = () => props.value ?? ctx.selectedLabel();
  return (
    <Text class={cn("text-sm", display() ? "text-foreground" : "text-muted-foreground", props.class, props.className)}>
      {display() || props.placeholder || "Select..."}
    </Text>
  );
}

export function ComboboxInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string; className?: string }) {
  const ctx = ComboboxCtx();
  const val = () => (props.value !== undefined ? resolve(props.value) : ctx.query());
  return (
    <BaseInput
      value={val()}
      placeholder={props.placeholder ?? "Search..."}
      onChange={(e) => {
        ctx.setQuery(e.value);
        props.onChange?.(e.value);
      }}
      class={cn("h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground", props.class, props.className)}
    />
  );
}

export function ComboboxContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = ComboboxCtx();
  const presence = usePresence(ctx.open, 130);
  return (
    <If when={presence.mounted()}>
      <Overlay
        anchor={ctx.triggerNode()}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "start"}
        offset={props.sideOffset ?? 6}
        onPressOutside={() => ctx.setOpen(false)}
        onCancel={() => ctx.setOpen(false)}
      >
        <MotionSurface
          open={presence.visible}
          preset="popover"
          role="listbox"
          class={cn("w-72 gap-1 rounded-lg border border-border bg-popover p-1 shadow-md", props.class, props.className)}
        >
          {props.children}
        </MotionSurface>
      </Overlay>
    </If>
  );
}

export function ComboboxList(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <Scroll class={cn("max-h-60 gap-0.5", props.class, props.className)}>{props.children}</Scroll>;
}

export function ComboboxEmpty(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("items-center py-6", props.class, props.className)}>
      <Text class="text-xs text-muted-foreground">{props.children ?? props.text ?? "No results found."}</Text>
    </View>
  );
}

export function ComboboxGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View role="group" class={cn("gap-0.5 py-1", props.class, props.className)}>{props.children}</View>;
}

export function ComboboxLabel(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("px-2 py-1 text-xs font-medium text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function ComboboxItem(props: {
  value?: string;
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = ComboboxCtx();
  const matches = () => {
    const q = ctx.query().trim().toLowerCase();
    if (!q) return true;
    const text = (props.label ?? props.value ?? "").toLowerCase();
    return text.includes(q);
  };
  const isSelected = () =>
    props.selected !== undefined
      ? props.selected
      : props.value !== undefined && ctx.value() === props.value;

  return (
    <If when={matches()}>
      <View
        role="option"
        focusable={!props.disabled}
        disabled={props.disabled}
        focusVisibleStyle={focusRingStyle()}
        accessibilityState={{ selected: isSelected(), disabled: Boolean(props.disabled) }}
        onPress={() => {
          if (props.disabled) return;
          if (props.value !== undefined) {
            ctx.selectValue(props.value, props.label);
          }
          props.onPress?.();
        }}
        class={cn(
          "flex-row items-center justify-between rounded-sm px-2 py-1.5",
          isSelected() ? "bg-muted" : "hover:bg-muted",
          props.disabled && "opacity-50",
          props.class,
          props.className,
        )}
      >
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-popover-foreground">{props.label}</Text>
        </If>
        {props.children}
        <If when={isSelected()}>
          <Icon name="check" size={14} />
        </If>
      </View>
    </If>
  );
}

export function ComboboxSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("my-1 h-px w-full bg-border", props.class, props.className)} />;
}

export function ComboboxCollection(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function ComboboxChips(props: { class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function ComboboxChip(props: { label?: string; onRemove?: () => void; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-1 rounded bg-muted px-1.5 py-0.5", props.class, props.className)}>
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-foreground">{props.label}</Text>
      </If>
      {props.children}
      <If when={Boolean(props.onRemove)}>
        <View
          role="button"
          focusable
          focusVisibleStyle={focusRingStyle()}
          accessibilityLabel="Remove item"
          onPress={props.onRemove}
          class="p-0.5"
        >
          <Icon name="x" size={11} tone="muted" />
        </View>
      </If>
    </View>
  );
}

export function ComboboxChipsInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string; className?: string }) {
  const ctx = ComboboxCtx();
  const val = () => (props.value !== undefined ? resolve(props.value) : ctx.query());
  return (
    <BaseInput
      value={val()}
      placeholder={props.placeholder ?? "Add..."}
      onChange={(e) => {
        ctx.setQuery(e.value);
        props.onChange?.(e.value);
      }}
      class={cn("h-6 min-w-16 flex-1 bg-transparent text-xs text-foreground", props.class, props.className)}
    />
  );
}

export function useComboboxAnchor() {
  const open = signal(false);
  return {
    open,
    setOpen: (v: boolean) => open.set(v),
    toggle: () => open.set(!open()),
  };
}
