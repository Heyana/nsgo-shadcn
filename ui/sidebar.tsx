import { LayoutAnimation, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface SidebarItemSpec {
  id: string;
  label: string;
  badge?: string;
  icon?: string;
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
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
              props.onToggleCollapse?.();
            }}
            class="size-7 items-center justify-center rounded-md border border-zinc-200 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800"
          >
            <Text class="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              {isCollapsed() ? "»" : "«"}
            </Text>
          </View>
        </If>
      </View>

      <View class="w-full gap-1">
        <Each of={props.items} key={(it) => it.id}>
          {(it) => {
            const isSel = () => active() === it().id;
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
                  <Text
                    class={cn(
                      "text-xs font-semibold",
                      isSel()
                        ? currentTheme().primaryText
                        : "text-zinc-500 dark:text-zinc-400",
                    )}
                  >
                    {it().icon ?? "•"}
                  </Text>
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
