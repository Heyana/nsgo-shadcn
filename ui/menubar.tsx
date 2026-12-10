import type { Align, JSX, Placement, YNode } from "nsgo";
import { context, Overlay, signal, Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence, useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";
import { DropdownMenu, type DropdownMenuItemSpec } from "./dropdown-menu";

export interface MenubarMenuSpec {
  id: string;
  label: string;
  items: readonly DropdownMenuItemSpec[];
}

interface MenubarCtxValue {
  activeMenu: () => string | null;
  setActiveMenu: (id: string | null) => void;
  registerMenu: (id: string) => void;
}

const MenubarCtx = context<MenubarCtxValue>({
  activeMenu: () => null,
  setActiveMenu: () => {},
  registerMenu: () => {},
});

interface MenubarItemEntry {
  disabled: () => boolean;
  activate: () => void;
}

interface MenubarMenuCtxValue {
  id: string;
  open: () => boolean;
  setOpen: (v: boolean) => void;
  triggerNode: () => YNode | null;
  setTriggerNode: (node: YNode | null) => void;
  highlighted: () => number;
  setHighlighted: (idx: number) => void;
  registerItem: (entry: MenubarItemEntry) => number;
}

const MenubarMenuCtx = context<MenubarMenuCtxValue>({
  id: "",
  open: () => false,
  setOpen: () => {},
  triggerNode: () => null,
  setTriggerNode: () => {},
  highlighted: () => -1,
  setHighlighted: () => {},
  registerItem: () => -1,
});

interface MenubarRadioCtxValue {
  value: () => string;
  onValueChange: (v: string) => void;
}

const MenubarRadioCtx = context<MenubarRadioCtxValue>({
  value: () => "",
  onValueChange: () => {},
});

interface MenubarSubCtxValue {
  open: () => boolean;
  setOpen: (v: boolean) => void;
}

const MenubarSubCtx = context<MenubarSubCtxValue>({
  open: () => false,
  setOpen: () => {},
});

let menubarMenuSeq = 0;

export interface MenubarProps {
  menus?: readonly MenubarMenuSpec[];
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Menubar(props: MenubarProps) {
  const activeMenu = signal<string | null>(null);
  const menuIds: string[] = [];
  const registerMenu = (id: string) => {
    if (!menuIds.includes(id)) menuIds.push(id);
  };

  useRovingKeyboard({
    active: () => activeMenu() !== null && menuIds.length > 1,
    count: () => menuIds.length,
    index: () => menuIds.indexOf(activeMenu() ?? ""),
    setIndex: (i) => {
      const id = menuIds[i];
      if (id) activeMenu.set(id);
    },
    orientation: "horizontal",
    overModals: true,
    onEscape: () => activeMenu.set(null),
  });

  if (props.menus === undefined) {
    return (
      <MenubarCtx.Provider value={{ activeMenu, setActiveMenu: (id) => activeMenu.set(id), registerMenu }}>
        <View
          testID={props.testID}
          role="menubar"
          class={cn(
            "flex-row items-center gap-1 rounded-lg border border-border bg-background p-1",
            props.class,
            props.className,
          )}
        >
          {props.children}
        </View>
      </MenubarCtx.Provider>
    );
  }

  return (
    <MenubarCtx.Provider value={{ activeMenu, setActiveMenu: (id) => activeMenu.set(id), registerMenu }}>
      <View
        testID={props.testID}
        role="menubar"
        class={cn(
          "flex-row items-center gap-1 rounded-lg border border-border bg-background p-1",
          props.class,
          props.className,
        )}
      >
        <Each of={props.menus} key={(m) => m.id}>
          {(m) => (
            <DropdownMenu
              testID={props.testID ? `${props.testID}-${m().id}` : undefined}
              label={m().label}
              items={m().items}
              trigger={
                <View
                  role="menuitem"
                  focusable
                  focusVisibleStyle={focusRingStyle()}
                  class="rounded-md px-2.5 py-1 transition-colors hover:bg-muted"
                >
                  <Text class="text-xs font-medium text-foreground">
                    {m().label}
                  </Text>
                </View>
              }
            />
          )}
        </Each>
      </View>
    </MenubarCtx.Provider>
  );
}

export function MenubarMenu(props: { value?: string; children?: JSX.Element }) {
  const bar = MenubarCtx();
  const id = props.value ?? `menubar-menu-${++menubarMenuSeq}`;
  bar.registerMenu(id);
  const triggerNode = signal<YNode | null>(null);
  const highlighted = signal(0);
  const items: MenubarItemEntry[] = [];
  const isOpen = () => bar.activeMenu() === id;
  const setOpen = (v: boolean) => {
    if (v) {
      items.length = 0;
      highlighted.set(0);
    }
    bar.setActiveMenu(v ? id : null);
  };
  const registerItem = (entry: MenubarItemEntry) => {
    const idx = items.length;
    items.push(entry);
    return idx;
  };

  useRovingKeyboard({
    active: isOpen,
    count: () => items.length,
    index: highlighted,
    setIndex: (i) => highlighted.set(i),
    isDisabled: (i) => Boolean(items[i]?.disabled()),
    activateOnSpace: true,
    overModals: true,
    onActivate: (i) => items[i]?.activate(),
    onEscape: () => setOpen(false),
  });

  return (
    <MenubarMenuCtx.Provider value={{ id, open: isOpen, setOpen, triggerNode, setTriggerNode: (n) => triggerNode.set(n), highlighted, setHighlighted: (i) => highlighted.set(i), registerItem }}>
      <View class="relative flex-row items-center">{props.children}</View>
    </MenubarMenuCtx.Provider>
  );
}

export function MenubarTrigger(props: {
  label?: string;
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const menu = MenubarMenuCtx();
  return (
    <View
      ref={(n: YNode) => menu.setTriggerNode(n)}
      role="menuitem"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ expanded: menu.open() }}
      onPress={() => {
        props.onPress?.();
        menu.setOpen(!menu.open());
      }}
      class={cn(
        "rounded-sm px-2.5 py-1 transition-colors",
        menu.open() ? "bg-muted" : "hover:bg-muted",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-foreground">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function MenubarPortal(props: { children?: JSX.Element }) {
  return <>{props.children}</>;
}

export function MenubarContent(props: {
  placement?: Placement;
  align?: Align;
  sideOffset?: number;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const menu = MenubarMenuCtx();
  const presence = usePresence(menu.open, 130);
  return (
    <If when={presence.mounted()}>
      <Overlay
        anchor={menu.triggerNode()}
        placement={props.placement ?? "bottom"}
        align={props.align ?? "start"}
        offset={props.sideOffset ?? 6}
        onPressOutside={() => menu.setOpen(false)}
        onCancel={() => menu.setOpen(false)}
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

export function MenubarGroup(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View role="group" class={cn("gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function MenubarLabel(props: { text?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("px-2 py-1 text-xs font-semibold text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function MenubarItem(props: {
  label?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const menu = MenubarMenuCtx();
  const activate = () => {
    if (props.disabled) return;
    props.onSelect?.();
    menu.setOpen(false);
  };
  const itemIndex = menu.registerItem({ disabled: () => Boolean(props.disabled), activate });
  const isHighlighted = () => itemIndex >= 0 && menu.highlighted() === itemIndex;
  return (
    <View
      role="menuitem"
      focusable={!props.disabled}
      disabled={props.disabled}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ disabled: Boolean(props.disabled) }}
      onMouseEnter={() => {
        if (!props.disabled && itemIndex >= 0) menu.setHighlighted(itemIndex);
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

export function MenubarCheckboxItem(props: {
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

export function MenubarRadioGroup(props: {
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
    <MenubarRadioCtx.Provider value={{ value: val, onValueChange: setVal }}>
      <View role="radiogroup" class={cn("gap-0.5", props.class, props.className)}>
        {props.children}
      </View>
    </MenubarRadioCtx.Provider>
  );
}

export function MenubarRadioItem(props: {
  value?: string;
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  const radioCtx = MenubarRadioCtx();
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

export function MenubarSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("my-1 h-px w-full bg-border", props.class, props.className)} />;
}

export function MenubarShortcut(props: { keys?: string; class?: string; className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("ml-auto font-mono text-xs text-muted-foreground", props.class, props.className)}>
      {props.keys}
      {props.children}
    </Text>
  );
}

export function MenubarSub(props: { defaultOpen?: boolean; children?: JSX.Element }) {
  const open = signal(Boolean(props.defaultOpen));
  return (
    <MenubarSubCtx.Provider value={{ open, setOpen: (v) => open.set(v) }}>
      <View class="gap-0.5">{props.children}</View>
    </MenubarSubCtx.Provider>
  );
}

export function MenubarSubTrigger(props: { label?: string; class?: string; className?: string; children?: JSX.Element }) {
  const sub = MenubarSubCtx();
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

export function MenubarSubContent(props: { class?: string; className?: string; children?: JSX.Element }) {
  const sub = MenubarSubCtx();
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
