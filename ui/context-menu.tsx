import { context, Overlay, signal, Text, View } from "nsgo";
import type { Align, JSX, Placement, YNode } from "nsgo";
import {
  ContextMenu as BaseContextMenu,
  MenuItem as BaseMenuItem,
  MenuSeparator as BaseMenuSeparator,
} from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";
import { Kbd } from "./kbd";
import type { DropdownMenuItemSpec } from "./dropdown-menu";

interface ContextMenuItemEntry {
  disabled: () => boolean;
  activate: () => void;
}

interface ContextMenuCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
  highlighted: () => number;
  setHighlighted: (idx: number) => void;
  registerItem: (entry: ContextMenuItemEntry) => number;
}

const ContextMenuCtx = context<ContextMenuCtxValue>({
  open: () => false,
  setOpen: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
  highlighted: () => -1,
  setHighlighted: () => {},
  registerItem: () => -1,
});

interface ContextMenuRadioCtxValue {
  value: () => string;
  onValueChange: (val: string) => void;
}

const ContextMenuRadioCtx = context<ContextMenuRadioCtxValue>({
  value: () => "",
  onValueChange: () => {},
});

interface ContextMenuSubCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
}

const ContextMenuSubCtx = context<ContextMenuSubCtxValue>({
  open: () => false,
  setOpen: () => {},
});

export interface ContextMenuProps {
  title?: string;
  items?: readonly DropdownMenuItemSpec[];
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  testID?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function ContextMenu(props: ContextMenuProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const triggerNode = signal<YNode | null>(null);
  const highlighted = signal(0);
  const menuItems: ContextMenuItemEntry[] = [];
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();
  const setOpen = (v: boolean) => {
    if (v) {
      menuItems.length = 0;
      highlighted.set(0);
    }
    if (props.open === undefined) internal.set(v);
    props.onOpenChange?.(v);
  };
  const registerItem = (entry: ContextMenuItemEntry) => {
    const idx = menuItems.length;
    menuItems.push(entry);
    return idx;
  };

  useRovingKeyboard({
    active: () => isOpen() && props.items === undefined,
    count: () => menuItems.length,
    index: highlighted,
    setIndex: (i) => highlighted.set(i),
    isDisabled: (i) => Boolean(menuItems[i]?.disabled()),
    activateOnSpace: true,
    overModals: true,
    onActivate: (i) => menuItems[i]?.activate(),
    onEscape: () => setOpen(false),
  });

  const ctxVal: ContextMenuCtxValue = {
    open: isOpen,
    setOpen,
    triggerNode,
    setTriggerNode: (n) => triggerNode.set(n),
    highlighted,
    setHighlighted: (i) => highlighted.set(i),
    registerItem,
  };

  if (props.items === undefined) {
    return (
      <ContextMenuCtx.Provider value={ctxVal}>
        <View testID={props.testID} class={cn("relative", props.class, props.className)}>
          {props.children}
        </View>
      </ContextMenuCtx.Provider>
    );
  }

  return (
    <ContextMenuCtx.Provider value={ctxVal}>
      <BaseContextMenu
        testID={props.testID}
        offset={4}
        popupClass="min-w-52 rounded-lg border border-border bg-popover p-1 shadow-md"
        trigger={<View class={cn(props.class, props.className)}>{props.children}</View>}
      >
        <MotionSurface preset="popover" role="menu" class="w-full">
          <If when={Boolean(props.title)}>
            <Text class="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
              {props.title}
            </Text>
          </If>
          <Each of={props.items} key={(it) => it.id}>
            {(it) => (
              <If
                when={!it().separator}
                else={
                  <BaseMenuSeparator class="my-1 h-px bg-border" />
                }
              >
                <BaseMenuItem
                  testID={props.testID ? `${props.testID}-item-${it().id}` : undefined}
                  disabled={it().disabled}
                  onSelect={() => it().onSelect?.()}
                  class={cn(
                    "flex-row items-center justify-between rounded-md px-2 py-1.5 transition-colors",
                    it().disabled
                      ? "opacity-40"
                      : it().destructive
                        ? "hover:bg-destructive/10"
                        : "hover:bg-muted",
                  )}
                >
                  <Text
                    class={cn(
                      "text-sm",
                      it().destructive
                        ? "font-medium text-destructive"
                        : "text-popover-foreground",
                    )}
                  >
                    {it().label ?? ""}
                  </Text>
                  <If when={Boolean(it().shortcut)}>
                    <Kbd keys={it().shortcut!} />
                  </If>
                </BaseMenuItem>
              </If>
            )}
          </Each>
        </MotionSurface>
      </BaseContextMenu>
    </ContextMenuCtx.Provider>
  );
}

export function ContextMenuTrigger(props: { class?: string; className?: string; children?: JSX.Element }) {
  const ctx = ContextMenuCtx();
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onContextMenu={() => ctx.setOpen(true)}
      onLongPress={() => ctx.setOpen(true)}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function ContextMenuPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function ContextMenuContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = ContextMenuCtx();
  const presence = usePresence(ctx.open, 130);
  return (
    <If when={presence.mounted()}>
      <Overlay
        anchor={ctx.triggerNode()}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "start"}
        offset={props.sideOffset ?? 4}
        onPressOutside={() => ctx.setOpen(false)}
        onCancel={() => ctx.setOpen(false)}
      >
        <MotionSurface
          open={presence.visible}
          preset="popover"
          role="menu"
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

export function ContextMenuGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View role="group" class={cn("gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function ContextMenuLabel(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("px-2 py-1 text-xs font-semibold text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function ContextMenuItem(props: {
  label?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = ContextMenuCtx();
  const activate = () => {
    if (props.disabled) return;
    props.onSelect?.();
    ctx.setOpen(false);
  };
  const itemIndex = ctx.registerItem({ disabled: () => Boolean(props.disabled), activate });
  const isHighlighted = () => itemIndex >= 0 && ctx.highlighted() === itemIndex;
  return (
    <View
      role="menuitem"
      focusable={!props.disabled}
      disabled={props.disabled}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ disabled: Boolean(props.disabled) }}
      onMouseEnter={() => {
        if (!props.disabled && itemIndex >= 0) ctx.setHighlighted(itemIndex);
      }}
      onPress={activate}
      class={cn(
        "flex-row items-center justify-between rounded-sm px-2 py-1.5 transition-colors",
        props.disabled
          ? "opacity-40"
          : isHighlighted()
            ? props.destructive
              ? "bg-destructive/10"
              : "bg-muted"
            : props.destructive
              ? "hover:bg-destructive/10"
              : "hover:bg-muted",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text class={cn("text-sm", props.destructive ? "text-destructive" : "text-popover-foreground")}>
          {props.label}
        </Text>
      </If>
      {props.children}
    </View>
  );
}

export function ContextMenuCheckboxItem(props: {
  label?: string;
  checked?: MaybeAccessor<boolean>;
  disabled?: boolean;
  onCheckedChange?: (v: boolean) => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const isChecked = () => Boolean(resolve(props.checked));
  return (
    <View
      role="menuitemcheckbox"
      focusable={!props.disabled}
      disabled={props.disabled}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ checked: isChecked(), disabled: Boolean(props.disabled) }}
      onPress={() => {
        if (props.disabled) return;
        props.onCheckedChange?.(!isChecked());
      }}
      class={cn(
        "flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-muted",
        props.disabled && "opacity-40",
        props.class,
        props.className,
      )}
    >
      <View class="flex-row items-center gap-2">
        <View class="size-4 items-center justify-center">
          <If when={isChecked()}>
            <Icon name="check" size={12} strokeWidth={2.4} />
          </If>
        </View>
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-popover-foreground">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </View>
  );
}

export function ContextMenuRadioGroup(props: {
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const internal = signal(props.defaultValue ?? "");
  const val = () => (props.value !== undefined ? resolve(props.value) : internal());
  const setVal = (v: string) => {
    if (props.value === undefined) internal.set(v);
    props.onValueChange?.(v);
  };
  return (
    <ContextMenuRadioCtx.Provider value={{ value: val, onValueChange: setVal }}>
      <View role="radiogroup" class={cn("gap-0.5", props.class, props.className)}>
        {props.children}
      </View>
    </ContextMenuRadioCtx.Provider>
  );
}

export function ContextMenuRadioItem(props: {
  value?: string;
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const radioCtx = ContextMenuRadioCtx();
  const isSelected = () =>
    props.selected !== undefined
      ? props.selected
      : props.value !== undefined && radioCtx.value() === props.value;

  return (
    <View
      role="menuitemradio"
      focusable={!props.disabled}
      disabled={props.disabled}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ checked: isSelected(), disabled: Boolean(props.disabled) }}
      onPress={() => {
        if (props.disabled) return;
        if (props.value !== undefined) radioCtx.onValueChange(props.value);
        props.onSelect?.();
      }}
      class={cn(
        "flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-muted",
        props.disabled && "opacity-40",
        props.class,
        props.className,
      )}
    >
      <View class="flex-row items-center gap-2">
        <View class="size-4 items-center justify-center">
          <If when={isSelected()}>
            <Icon name="dot" size={14} strokeWidth={3} />
          </If>
        </View>
        <If when={Boolean(props.label)}>
          <Text class="text-sm text-popover-foreground">{props.label}</Text>
        </If>
        {props.children}
      </View>
    </View>
  );
}

export function ContextMenuSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("my-1 h-px w-full bg-border", props.class, props.className)} />;
}

export function ContextMenuShortcut(props: { keys?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("ml-auto font-mono text-xs text-muted-foreground", props.class, props.className)}>
      {props.keys}
      {props.children}
    </Text>
  );
}

export function ContextMenuSub(props: { defaultOpen?: boolean; children?: JSX.Element }) {
  const open = signal(Boolean(props.defaultOpen));
  return (
    <ContextMenuSubCtx.Provider value={{ open, setOpen: (v) => open.set(v) }}>
      <View class="gap-0.5">{props.children}</View>
    </ContextMenuSubCtx.Provider>
  );
}

export function ContextMenuSubTrigger(props: { label?: string; class?: string; className?: string; children?: JSX.Element }) {
  const sub = ContextMenuSubCtx();
  return (
    <View
      role="menuitem"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: sub.open() }}
      onPress={() => sub.setOpen(!sub.open())}
      class={cn("flex-row items-center justify-between rounded-sm px-2 py-1.5 hover:bg-muted", props.class, props.className)}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-popover-foreground">{props.label}</Text>
      </If>
      {props.children}
      <Icon name="chevron-right" size={12} tone="muted" />
    </View>
  );
}

export function ContextMenuSubContent(props: { class?: string; className?: string; children?: JSX.Element }) {
  const sub = ContextMenuSubCtx();
  const presence = usePresence(sub.open, 130);
  return (
    <If when={presence.mounted()}>
      <MotionSurface
        open={presence.visible}
        preset="popover"
        role="menu"
        class={cn("ml-2 mt-0.5 min-w-40 gap-0.5 rounded-lg border border-border bg-popover p-1 shadow-md", props.class, props.className)}
      >
        {props.children}
      </MotionSurface>
    </If>
  );
}
