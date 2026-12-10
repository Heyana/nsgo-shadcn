import { context, LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Input as BaseInput } from "nsgo/base";
import { Icon, ICON_PATHS, type IconName } from "../lib/icons";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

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
  testID?: string;
}

export function Sidebar(props: SidebarProps) {
  const isCollapsed = () => Boolean(resolve(props.collapsed));
  const active = () => resolve(props.activeId);

  return (
    <View
      testID={props.testID}
      class={cn(
        "gap-3 rounded-xl border border-zinc-200 bg-white p-3 transition-all dark:border-zinc-800 dark:bg-zinc-950",
        isCollapsed() ? "w-16 items-center" : "w-56",
        props.class,
      )}
    >
      <View class="w-full flex-row items-center justify-between gap-2 px-1">
        <If when={!isCollapsed()}>
          <View class="gap-0.5">
            <Text class="text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {props.title}
            </Text>
            <If when={Boolean(props.subtitle)}>
              <Text class="text-[11px] text-zinc-500 dark:text-zinc-400">
                {props.subtitle}
              </Text>
            </If>
          </View>
        </If>
        <If when={Boolean(props.onToggleCollapse)}>
          <View
            testID={props.testID ? `${props.testID}-toggle` : undefined}
            role="button"
            accessibilityLabel={isCollapsed() ? "Expand sidebar" : "Collapse sidebar"}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
              props.onToggleCollapse?.();
            }}
            class="size-7 items-center justify-center rounded-md border border-zinc-200 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800"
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
                role="button"
                onPress={() => props.onSelect?.(it().id)}
                class={cn(
                  "flex-row items-center justify-between rounded-lg px-2.5 py-2 transition-colors active:scale-[0.98]",
                  isSel()
                    ? currentTheme().primaryBg
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800",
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
                            : "text-zinc-500 dark:text-zinc-400",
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
                          : "text-zinc-800 dark:text-zinc-200",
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
                        : "text-zinc-400",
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
        <View class="mt-auto w-full border-t border-zinc-200 pt-2.5 dark:border-zinc-800">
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
        default: "hover:bg-zinc-100 dark:hover:bg-zinc-800",
        outline: "border border-zinc-200 bg-white shadow-xs hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800",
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
  toggle: () => void;
}

const SidebarCtx = context<SidebarContextValue>({
  open: () => true,
  toggle: () => {},
});

export function SidebarProvider(props: { defaultOpen?: boolean; class?: string; children?: JSX.Element }) {
  const open = signal(props.defaultOpen ?? true);
  return (
    <SidebarCtx.Provider value={{ open, toggle: () => open.update((v) => !v) }}>
      <View class={cn("flex-row w-full", props.class)}>{props.children}</View>
    </SidebarCtx.Provider>
  );
}

export function SidebarTrigger(props: { onPress?: () => void; class?: string }) {
  const ctx = SidebarCtx();
  return (
    <View
      role="button"
      accessibilityLabel="Toggle sidebar"
      onPress={() => {
        ctx.toggle();
        props.onPress?.();
      }}
      class={cn("size-7 items-center justify-center rounded-md border border-zinc-200 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800", props.class)}
    >
      <Icon name="panel-left" size={14} tone="muted" />
    </View>
  );
}

export function SidebarRail(props: { onPress?: () => void; class?: string }) {
  const ctx = SidebarCtx();
  return (
    <View
      role="button"
      onPress={() => {
        ctx.toggle();
        props.onPress?.();
      }}
      class={cn("w-1 bg-transparent hover:bg-zinc-200 dark:hover:bg-zinc-800", props.class)}
    />
  );
}

export function SidebarInset(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 bg-white dark:bg-zinc-950", props.class)}>{props.children}</View>;
}

export function SidebarInput(props: { value?: MaybeAccessor<string>; placeholder?: string; onChange?: (v: string) => void; class?: string }) {
  return (
    <BaseInput
      value={props.value !== undefined ? resolve(props.value) : ""}
      placeholder={props.placeholder ?? "Search..."}
      onChange={(e) => props.onChange?.(e.value)}
      class={cn("h-8 w-full rounded-md border border-zinc-200 bg-white px-2.5 text-xs text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50", props.class)}
    />
  );
}

export function SidebarHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-2 p-2", props.class)}>{props.children}</View>;
}

export function SidebarFooter(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-2 p-2", props.class)}>{props.children}</View>;
}

export function SidebarSeparator(props: { class?: string }) {
  return <View class={cn("mx-2 h-px bg-zinc-200 dark:bg-zinc-800", props.class)} />;
}

export function SidebarContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-1 gap-2 p-2", props.class)}>{props.children}</View>;
}

export function SidebarGroup(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1 p-1", props.class)}>{props.children}</View>;
}

export function SidebarGroupLabel(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("px-2 py-1 text-xs font-medium text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}

export function SidebarGroupAction(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return <View role="button" onPress={props.onPress} class={cn("size-6 items-center justify-center rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800", props.class)}>{props.children}</View>;
}

export function SidebarGroupContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function SidebarMenu(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-0.5", props.class)}>{props.children}</View>;
}

export function SidebarMenuItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center", props.class)}>{props.children}</View>;
}

export function SidebarMenuButton(props: {
  variant?: SidebarMenuButtonVariant;
  size?: SidebarMenuButtonSize;
  isActive?: boolean;
  label?: string;
  onPress?: () => void;
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role="button"
      onPress={props.onPress}
      class={cn(
        "w-full",
        sidebarMenuButtonVariants({ variant: props.variant ?? "default", size: props.size ?? "default" }),
        props.isActive && "bg-zinc-100 font-medium dark:bg-zinc-800",
        props.class,
      )}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function SidebarMenuAction(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return <View role="button" onPress={props.onPress} class={cn("ml-auto size-6 items-center justify-center rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700", props.class)}>{props.children}</View>;
}

export function SidebarMenuBadge(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("ml-auto rounded px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800", props.class)}>
      <Text class="text-[11px] font-medium text-zinc-600 dark:text-zinc-300">{props.text}{props.children}</Text>
    </View>
  );
}

export function SidebarMenuSkeleton(props: { class?: string }) {
  return (
    <View class={cn("h-8 w-full flex-row items-center gap-2 px-2", props.class)}>
      <View class="size-4 rounded bg-zinc-200 dark:bg-zinc-800" />
      <View class="h-3 flex-1 rounded bg-zinc-200 dark:bg-zinc-800" />
    </View>
  );
}

export function SidebarMenuSub(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("ml-3.5 gap-0.5 border-l border-zinc-200 pl-2.5 dark:border-zinc-800", props.class)}>{props.children}</View>;
}

export function SidebarMenuSubItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class)}>{props.children}</View>;
}

export function SidebarMenuSubButton(props: { label?: string; isActive?: boolean; onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View
      role="button"
      onPress={props.onPress}
      class={cn("h-7 flex-row items-center rounded-md px-2 hover:bg-zinc-100 dark:hover:bg-zinc-800", props.isActive && "bg-zinc-100 dark:bg-zinc-800", props.class)}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-xs text-zinc-700 dark:text-zinc-300">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}
