import { context, LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Input as BaseInput } from "nsgo/base";
import { Icon, ICON_PATHS, type IconName } from "../lib/icons";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

export interface SidebarItemSpec {
  id: string;
  label: string;
  badge?: string;
  icon?: IconName | string;
}

export interface SidebarProps {
  title: string;
  subtitle?: string;
  items: readonly SidebarItemSpec[];
  activeId: MaybeAccessor<string>;
  onSelect?: (id: string) => void;
  collapsed?: MaybeAccessor<boolean>;
  onToggleCollapse?: () => void;
  footer?: JSX.Element;
  class?: string;
  className?: string;
  testID?: string;
}

export function Sidebar(props: SidebarProps) {
  const isCollapsed = () => Boolean(resolve(props.collapsed));
  const active = () => resolve(props.activeId);

  return (
    <View
      testID={props.testID}
      class={cn(
        "gap-3 rounded-xl border border-border bg-background p-3 transition-all",
        isCollapsed() ? "w-16 items-center" : "w-56",
        props.class,
        props.className,
      )}
    >
      <View class="w-full flex-row items-center justify-between gap-2 px-1">
        <If when={!isCollapsed()}>
          <View class="gap-0.5">
            <Text class="text-sm font-bold text-foreground">
              {props.title}
            </Text>
            <If when={Boolean(props.subtitle)}>
              <Text class="text-[11px] text-muted-foreground">
                {props.subtitle}
              </Text>
            </If>
          </View>
        </If>
        <If when={Boolean(props.onToggleCollapse)}>
          <View
            testID={props.testID ? `${props.testID}-toggle` : undefined}
            role="button" focusable focusVisibleStyle={focusRingStyle()}
            accessibilityLabel={isCollapsed() ? "Expand sidebar" : "Collapse sidebar"}
            accessibilityState={{ expanded: !isCollapsed() }}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
              props.onToggleCollapse?.();
            }}
            class="size-7 items-center justify-center rounded-md border border-border hover:bg-muted active:scale-95"
          >
            <Icon name="panel-left" size={14} tone="muted" />
          </View>
        </If>
      </View>

      <View class="w-full gap-1">
        <Each of={props.items} key={(it) => it.id}>
          {(it) => {
            const isSel = () => active() === it().id;
            const iconVal = () => it().icon;
            const isKnownIcon = () => Boolean(iconVal() && iconVal()! in ICON_PATHS);
            return (
              <View
                testID={props.testID ? `${props.testID}-item-${it().id}` : undefined}
                role="button" focusable focusVisibleStyle={focusRingStyle()}
                onPress={() => props.onSelect?.(it().id)}
                class={cn(
                  "flex-row items-center justify-between rounded-lg px-2.5 py-2 transition-colors active:scale-[0.98]",
                  isSel()
                    ? currentTheme().primaryBg
                    : "hover:bg-muted",
                )}
              >
                <View class="flex-row items-center gap-2">
                  <If
                    when={isKnownIcon() || !iconVal()}
                    else={
                      <Text
                        class={cn(
                          "text-xs font-semibold",
                          isSel()
                            ? currentTheme().primaryText
                            : "text-muted-foreground",
                        )}
                      >
                        {iconVal()}
                      </Text>
                    }
                  >
                    <Icon
                      name={() => (isKnownIcon() ? (iconVal() as IconName) : "dot")}
                      size={14}
                      tone={() => (isSel() ? "inverted" : "muted")}
                    />
                  </If>
                  <If when={!isCollapsed()}>
                    <Text
                      class={cn(
                        "text-xs font-medium",
                        isSel()
                          ? currentTheme().primaryText
                          : "text-foreground",
                      )}
                    >
                      {it().label}
                    </Text>
                  </If>
                </View>
                <If when={!isCollapsed() && Boolean(it().badge)}>
                  <Text
                    class={cn(
                      "font-mono text-[10px]",
                      isSel()
                        ? currentTheme().primaryText
                        : "text-muted-foreground",
                    )}
                  >
                    {it().badge}
                  </Text>
                </If>
              </View>
            );
          }}
        </Each>
      </View>

      <If when={!isCollapsed() && Boolean(props.footer)}>
        <View class="mt-auto w-full border-t border-border pt-2.5">
          {props.footer}
        </View>
      </If>
    </View>
  );
}

export type SidebarMenuButtonVariant = "default" | "outline";
export type SidebarMenuButtonSize = "default" | "sm" | "lg";

const sidebarMenuButtonVariants = cva(
  "flex-row items-center gap-2 rounded-md px-2 text-left transition-colors",
  {
    variants: {
      variant: {
        default: "hover:bg-muted",
        outline: "border border-border bg-background shadow-xs hover:bg-muted",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

interface SidebarContextValue {
  open: () => boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
}

const SidebarCtx = context<SidebarContextValue>({
  open: () => true,
  setOpen: () => {},
  toggle: () => {},
});

export function SidebarProvider(props: { defaultOpen?: boolean; class?: string;
  className?: string; children?: JSX.Element }) {
  const open = signal(props.defaultOpen ?? true);
  return (
    <SidebarCtx.Provider value={{ open, setOpen: (v) => open.set(v), toggle: () => open.update((v) => !v) }}>
      <View class={cn("flex-row w-full", props.class, props.className)}>{props.children}</View>
    </SidebarCtx.Provider>
  );
}

export function SidebarTrigger(props: { onPress?: () => void; class?: string; className?: string }) {
  const ctx = SidebarCtx();
  return (
    <View
      role="button" focusable focusVisibleStyle={focusRingStyle()}
      accessibilityLabel="Toggle sidebar"
      accessibilityState={{ expanded: ctx.open() }}
      onPress={() => {
        ctx.toggle();
        props.onPress?.();
      }}
      class={cn("size-7 items-center justify-center rounded-md border border-border hover:bg-muted", props.class, props.className)}
    >
      <Icon name="panel-left" size={14} tone="muted" />
    </View>
  );
}

export function SidebarRail(props: { onPress?: () => void; class?: string; className?: string }) {
  const ctx = SidebarCtx();
  return (
    <View
      role="button" focusable focusVisibleStyle={focusRingStyle()}
      onPress={() => {
        ctx.toggle();
        props.onPress?.();
      }}
      class={cn("w-1 bg-transparent hover:bg-muted", props.class, props.className)}
    />
  );
}

export function SidebarInset(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 bg-background", props.class, props.className)}>{props.children}</View>;
}

export function SidebarInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string; className?: string }) {
  return (
    <BaseInput
      value={props.value !== undefined ? resolve(props.value) : ""}
      placeholder={props.placeholder ?? "Search..."}
      onChange={(e) => props.onChange?.(e.value)}
      class={cn("h-8 w-full rounded-md border border-border bg-background px-2.5 text-xs text-foreground", props.class, props.className)}
    />
  );
}

export function SidebarHeader(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-2 p-2", props.class, props.className)}>{props.children}</View>;
}

export function SidebarFooter(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-2 p-2", props.class, props.className)}>{props.children}</View>;
}

export function SidebarSeparator(props: { class?: string; className?: string }) {
  return <View class={cn("mx-2 h-px bg-muted", props.class, props.className)} />;
}

export function SidebarContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-2 p-2", props.class, props.className)}>{props.children}</View>;
}

export function SidebarGroup(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1 p-1", props.class, props.className)}>{props.children}</View>;
}

export function SidebarGroupLabel(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-medium text-muted-foreground", props.class, props.className)}>{props.text}{props.children}</Text>;
}

export function SidebarGroupAction(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  return <View role="button" focusable focusVisibleStyle={focusRingStyle()} onPress={props.onPress} class={cn("size-6 items-center justify-center rounded-md hover:bg-muted", props.class, props.className)}>{props.children}</View>;
}

export function SidebarGroupContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function SidebarMenu(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class, props.className)}>{props.children}</View>;
}

export function SidebarMenuItem(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center", props.class, props.className)}>{props.children}</View>;
}

export function SidebarMenuButton(props: {
  variant?: SidebarMenuButtonVariant;
  size?: SidebarMenuButtonSize;
  isActive?: boolean;
  label?: string;
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role="button" focusable focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ selected: Boolean(props.isActive) }}
      onPress={props.onPress}
      class={cn(
        "w-full",
        sidebarMenuButtonVariants({ variant: props.variant ?? "default", size: props.size ?? "default" }),
        props.isActive && "bg-muted font-medium",
        props.class,
        props.className,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-foreground">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function SidebarMenuAction(props: { onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  return <View role="button" focusable focusVisibleStyle={focusRingStyle()} onPress={props.onPress} class={cn("ml-auto size-6 items-center justify-center rounded-md hover:bg-muted", props.class, props.className)}>{props.children}</View>;
}

export function SidebarMenuBadge(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("ml-auto rounded px-1.5 py-0.5 bg-muted", props.class, props.className)}>
      <Text class="text-[11px] font-medium text-muted-foreground">{props.text}{props.children}</Text>
    </View>
  );
}

export function SidebarMenuSkeleton(props: { class?: string; className?: string }) {
  return (
    <View class={cn("h-8 w-full flex-row items-center gap-2 px-2", props.class, props.className)}>
      <View class="size-4 rounded bg-muted" />
      <View class="h-3 flex-1 rounded bg-muted" />
    </View>
  );
}

export function SidebarMenuSub(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("ml-3.5 gap-0.5 border-l border-border pl-2.5", props.class, props.className)}>{props.children}</View>;
}

export function SidebarMenuSubItem(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class, props.className)}>{props.children}</View>;
}

export function SidebarMenuSubButton(props: { label?: string; isActive?: boolean; onPress?: () => void; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <View
      role="button" focusable focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ selected: Boolean(props.isActive) }}
      onPress={props.onPress}
      class={cn("h-7 flex-row items-center rounded-md px-2 hover:bg-muted", props.isActive && "bg-muted", props.class, props.className)}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-xs text-foreground">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function useSidebar() {
  const ctx = SidebarCtx();
  return {
    open: ctx.open,
    setOpen: ctx.setOpen,
    toggleSidebar: () => ctx.setOpen(!ctx.open()),
    state: () => (ctx.open() ? "expanded" : "collapsed"),
  };
}
