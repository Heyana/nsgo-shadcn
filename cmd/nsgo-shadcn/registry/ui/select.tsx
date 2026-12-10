import type { Align, JSX, Placement, YNode } from "nsgo";
import { context, effect, Overlay, Scroll, signal, Text, View } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard, useSpringValue } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

interface SelectContextValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  value: () => string;
  selectValue: (val: string, label?: string) => void;
  selectedLabel: () => string | undefined;
  disabled: () => boolean;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
  testID?: string;
}

const SelectCtx = context<SelectContextValue>({
  open: () => false,
  setOpen: () => {},
  value: () => "",
  selectValue: () => {},
  selectedLabel: () => undefined,
  disabled: () => false,
  triggerNode: () => null,
  setTriggerNode: () => {},
});

export interface SelectProps {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  options?: readonly SelectOption[];
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Select(props: SelectProps) {
  const internalOpen = signal(Boolean(props.defaultOpen));
  const internalValue = signal(props.defaultValue ?? "");
  const labelMap = signal<Record<string, string>>({});
  const triggerNode = signal<YNode | null>(null);

  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internalOpen();
  const setOpen = (v: boolean) => {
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

  const selectedOption = () =>
    props.options?.find((opt) => opt.value === current());

  const selectedLabel = () => {
    const opt = selectedOption();
    if (opt) return opt.label;
    const cur = current();
    return cur ? (labelMap()[cur] ?? cur) : undefined;
  };

  const ctxValue: SelectContextValue = {
    open: isOpen,
    setOpen,
    value: current,
    selectValue,
    selectedLabel,
    disabled: isDisabled,
    triggerNode,
    setTriggerNode: (n) => triggerNode.set(n),
    testID: props.testID,
  };

  // Compositional mode: <Select><SelectTrigger>...</SelectTrigger><SelectContent>...</SelectContent></Select>
  if (props.options === undefined) {
    return (
      <SelectCtx.Provider value={ctxValue}>
        <View
          testID={props.testID}
          class={cn("relative w-full", props.class, props.className)}
        >
          {props.children}
        </View>
      </SelectCtx.Provider>
    );
  }

  // Shorthand mode with native anchored BasePopover
  const chevronSpin = useSpringValue(() => (isOpen() ? 1 : 0), { stiffness: 400, damping: 28 });
  const chevronRotate = chevronSpin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });
  const presence = usePresence(isOpen, 130);
  const highlighted = signal(0);

  effect(() => {
    if (isOpen() && props.options) {
      const selIdx = props.options.findIndex((o) => o.value === current());
      highlighted.set(selIdx >= 0 ? selIdx : 0);
    }
  });

  useRovingKeyboard({
    active: () => isOpen() && props.options !== undefined,
    count: () => props.options?.length ?? 0,
    index: highlighted,
    setIndex: (i) => highlighted.set(i),
    activateOnSpace: true,
    overModals: true,
    onActivate: (i) => {
      const opt = props.options?.[i];
      if (opt) selectValue(opt.value, opt.label);
    },
    onEscape: () => setOpen(false),
  });

  return (
    <SelectCtx.Provider value={ctxValue}>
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
        popupClass="w-64 overflow-hidden rounded-lg border border-border bg-popover shadow-md"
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
                selectedOption()
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {selectedOption()?.label ?? props.placeholder ?? "Select an option"}
            </Text>
            <Icon name="chevron-down" size={14} tone="muted" rotate={chevronRotate} />
          </View>
        }
      >
        <MotionSurface open={presence.visible} preset="popover">
          <Scroll class="max-h-64">
            <View role="listbox" class="gap-0.5 p-1">
              <Each of={props.options} key={(opt) => opt.value}>
                {(opt, idx) => {
                  const isSelected = () => current() === opt().value;
                  const isHighlighted = () => highlighted() === idx();
                  return (
                    <View
                      testID={props.testID ? `${props.testID}-opt-${opt().value}` : undefined}
                      role="option"
                      focusable
                      focusVisibleStyle={focusRingStyle()}
                      accessibilityState={{ selected: isSelected() }}
                      onMouseEnter={() => highlighted.set(idx())}
                      onPress={() => selectValue(opt().value, opt().label)}
                      class={cn(
                        "flex-row items-center justify-between rounded-md px-2.5 py-2 transition-colors",
                        isHighlighted() || isSelected()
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
    </SelectCtx.Provider>
  );
}

export function SelectTrigger(props: {
  onPress?: () => void;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  const ctx = SelectCtx();
  const isDisabled = () =>
    ctx.disabled() || Boolean(resolve(props.disabled));
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      testID={props.testID}
      role="combobox"
      focusable={!isDisabled()}
      disabled={isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open(), disabled: isDisabled() }}
      onPress={() => {
        if (isDisabled()) return;
        props.onPress?.();
        ctx.setOpen(!ctx.open());
      }}
      class={cn(
        "h-9 flex-row items-center justify-between gap-2 rounded-md border border-input bg-background px-3 shadow-xs transition-colors hover:bg-muted/50",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      {props.children}
      <Icon name="chevron-down" size={14} tone="muted" />
    </View>
  );
}

export function SelectValue(props: {
  value?: string;
  placeholder?: string;
  class?: string;
  className?: string;
}) {
  const ctx = SelectCtx();
  const display = () => props.value ?? ctx.selectedLabel();
  return (
    <Text
      class={cn(
        "text-sm",
        display() ? "text-foreground" : "text-muted-foreground",
        props.class,
        props.className,
      )}
    >
      {display() || props.placeholder || "Select an option"}
    </Text>
  );
}

export function SelectContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = SelectCtx();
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
          class={cn(
            "min-w-44 gap-0.5 rounded-lg border border-border bg-popover p-1 shadow-md",
            props.class,
            props.className,
          )}
        >
          {props.children}
        </MotionSurface>
      </Overlay>
    </If>
  );
}

export function SelectGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View role="group" class={cn("gap-0.5 py-0.5", props.class, props.className)}>{props.children}</View>;
}

export function SelectLabel(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("px-2 py-1 text-xs font-medium text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function SelectItem(props: {
  value?: string;
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = SelectCtx();
  const isSelected = () =>
    props.selected !== undefined
      ? props.selected
      : props.value !== undefined && ctx.value() === props.value;

  return (
    <View
      role="option"
      focusable={!props.disabled}
      disabled={props.disabled}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ selected: isSelected(), disabled: Boolean(props.disabled) }}
      onPress={() => {
        if (props.disabled) return;
        if (props.value !== undefined) {
          const textLabel =
            props.label ?? (typeof props.children === "string" ? props.children : undefined);
          ctx.selectValue(props.value, textLabel);
        }
        props.onSelect?.();
      }}
      class={cn(
        "flex-row items-center justify-between rounded-sm px-2 py-1.5 transition-colors",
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
  );
}

export function SelectSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("my-1 h-px w-full bg-border", props.class, props.className)} />;
}

export function SelectScrollUpButton(props: { class?: string; className?: string }) {
  return (
    <View class={cn("items-center py-0.5", props.class, props.className)}>
      <Icon name="chevron-up" size={12} tone="muted" />
    </View>
  );
}

export function SelectScrollDownButton(props: { class?: string; className?: string }) {
  return (
    <View class={cn("items-center py-0.5", props.class, props.className)}>
      <Icon name="chevron-down" size={12} tone="muted" />
    </View>
  );
}
