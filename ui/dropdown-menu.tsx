import { context, Overlay, signal, Text, View } from "nsgo";
import type { Align, JSX, Placement, YNode } from "nsgo";
import {
  Menu as BaseMenu,
  MenuItem as BaseMenuItem,
  MenuSeparator as BaseMenuSeparator,
} from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";
import { Kbd } from "./kbd";

export interface DropdownMenuItemSpec {
  id: string;
  label?: string;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  checked?: MaybeAccessor<boolean>;
  separator?: boolean;
  onSelect?: () => void;
}

interface MenuItemEntry {
  disabled: () => boolean;
  activate: () => void;
}

interface DropdownMenuCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
  highlighted: () => number;
  setHighlighted: (idx: number) => void;
  registerItem: (entry: MenuItemEntry) => number;
}

const DropdownMenuCtx = context<DropdownMenuCtxValue>({
  open: () => false,
  setOpen: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
  highlighted: () => -1,
  setHighlighted: () => {},
  registerItem: () => -1,
});

interface DropdownMenuRadioCtxValue {
  value: () => string;
  onValueChange: (val: string) => void;
}

const DropdownMenuRadioCtx = context<DropdownMenuRadioCtxValue>({
  value: () => "",
  onValueChange: () => {},
});

interface DropdownMenuSubCtxValue {
  open: () => boolean;
  setOpen: (open: boolean) => void;
}

const DropdownMenuSubCtx = context<DropdownMenuSubCtxValue>({
  open: () => false,
  setOpen: () => {},
});

export interface DropdownMenuProps {
  label?: string;
  trigger?: JSX.Element;
  items?: readonly DropdownMenuItemSpec[];
  open?: MaybeAccessor<boolean>;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  testID?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function DropdownMenu(props: DropdownMenuProps) {
  const internal = signal(Boolean(props.defaultOpen));
  const triggerNode = signal<YNode | null>(null);
  const highlighted = signal(0);
  const menuItems: MenuItemEntry[] = [];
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
  const registerItem = (entry: MenuItemEntry) => {
    const idx = menuItems.length;
    menuItems.push(entry);
    return idx;
  };

  useRovingKeyboard({
    active: () => isOpen() && (props.trigger === undefined || props.items === undefined),
    count: () => menuItems.length,
    index: highlighted,
    setIndex: (i) => highlighted.set(i),
    isDisabled: (i) => Boolean(menuItems[i]?.disabled()),
    activateOnSpace: true,
    overModals: true,
    onActivate: (i) => menuItems[i]?.activate(),
    onEscape: () => setOpen(false),
  });

  const ctxVal: DropdownMenuCtxValue = {
    open: isOpen,
    setOpen,
    triggerNode,
    setTriggerNode: (n) => triggerNode.set(n),
    highlighted,
    setHighlighted: (i) => highlighted.set(i),
    registerItem,
  };

  if (props.trigger === undefined || props.items === undefined) {
    return (
      <DropdownMenuCtx.Provider value={ctxVal}>
        <View testID={props.testID} class={cn("relative", props.class, props.className)}>
          {props.children}
        </View>
      </DropdownMenuCtx.Provider>
    );
  }

  return (
    <DropdownMenuCtx.Provider value={ctxVal}>
      <BaseMenu
        testID={props.testID}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "start"}
        offset={6}
        popupClass="min-w-52 rounded-lg border border-border bg-popover p-1 shadow-md"
        trigger={props.trigger}
        class={cn(props.class, props.className)}
      >
        <MotionSurface preset="popover" role="menu" class="w-full">
          <If when={Boolean(props.label)}>
            <Text class="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
              {props.label}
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
                  <View class="flex-row items-center gap-2">
                    <If when={it().checked !== undefined}>
                      <View class="size-3.5 items-center justify-center">
                        <If when={resolve(it().checked!)}>
                          <Icon name="check" size={12} strokeWidth={2.4} />
                        </If>
                      </View>
                    </If>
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
                  </View>
                  <If when={Boolean(it().shortcut)}>
                    <Kbd keys={it().shortcut!} />
                  </If>
                </BaseMenuItem>
              </If>
            )}
          </Each>
        </MotionSurface>
      </BaseMenu>
    </DropdownMenuCtx.Provider>
  );
}

export function DropdownMenuTrigger(props: {
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = DropdownMenuCtx();
  return (
    <View
      ref={(n: YNode) => ctx.setTriggerNode(n)}
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: ctx.open() }}
      onPress={() => {
        props.onPress?.();
        ctx.setOpen(!ctx.open());
      }}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </View>
  );
}

export function DropdownMenuPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function DropdownMenuContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = DropdownMenuCtx();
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

export function DropdownMenuGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View role="group" class={cn("gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function DropdownMenuLabel(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("px-2 py-1 text-xs font-semibold text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function DropdownMenuItem(props: {
  label?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const ctx = DropdownMenuCtx();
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

export function DropdownMenuCheckboxItem(props: {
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

export function DropdownMenuRadioGroup(props: {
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
    <DropdownMenuRadioCtx.Provider value={{ value: val, onValueChange: setVal }}>
      <View role="radiogroup" class={cn("gap-0.5", props.class, props.className)}>
        {props.children}
      </View>
    </DropdownMenuRadioCtx.Provider>
  );
}

export function DropdownMenuRadioItem(props: {
  value?: string;
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const radioCtx = DropdownMenuRadioCtx();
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

export function DropdownMenuSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("my-1 h-px w-full bg-border", props.class, props.className)} />;
}

export function DropdownMenuShortcut(props: { keys?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("ml-auto font-mono text-xs text-muted-foreground", props.class, props.className)}>
      {props.keys}
      {props.children}
    </Text>
  );
}

export function DropdownMenuSub(props: { defaultOpen?: boolean; children?: JSX.Element }) {
  const open = signal(Boolean(props.defaultOpen));
  return (
    <DropdownMenuSubCtx.Provider value={{ open, setOpen: (v) => open.set(v) }}>
      <View class="gap-0.5">{props.children}</View>
    </DropdownMenuSubCtx.Provider>
  );
}

export function DropdownMenuSubTrigger(props: { label?: string; class?: string; className?: string; children?: JSX.Element }) {
  const sub = DropdownMenuSubCtx();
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

export function DropdownMenuSubContent(props: { class?: string; className?: string; children?: JSX.Element }) {
  const sub = DropdownMenuSubCtx();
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
