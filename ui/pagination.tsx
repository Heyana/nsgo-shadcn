import type { JSX } from "nsgo";
import { Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface PaginationProps {
  page: MaybeAccessor<number>;
  totalPages: MaybeAccessor<number>;
  onPageChange?: (page: number) => void;
  class?: string;
  testID?: string;
}

export function Pagination(props: PaginationProps) {
  const total = () => Math.max(1, resolve(props.totalPages));
  const cur = () => Math.max(1, Math.min(total(), resolve(props.page)));
  const pages = () => Array.from({ length: total() }, (_, i) => i + 1);

  return (
    <View testID={props.testID} class={cn("flex-row items-center gap-1", props.class)}>
      <View
        testID={props.testID ? `${props.testID}-prev` : undefined}
        role="button"
        onPress={() => {
          if (cur() > 1) props.onPageChange?.(cur() - 1);
        }}
        class={cn(
          "h-8 flex-row items-center justify-center gap-1 rounded-md border border-zinc-200 px-2.5 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800",
          cur() <= 1 && "opacity-40",
        )}
      >
        <Icon name="chevron-left" size={13} />
        <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Prev
        </Text>
      </View>

      <Each of={pages()} key={(p) => p}>
        {(p) => {
          const active = () => cur() === p();
          return (
            <View
              testID={props.testID ? `${props.testID}-p-${p()}` : undefined}
              role="button"
              onPress={() => props.onPageChange?.(p())}
              class={cn(
                "size-8 items-center justify-center rounded-md transition-all active:scale-95",
                active()
                  ? currentTheme().primaryBg
                  : "border border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800",
              )}
            >
              <Text
                class={cn(
                  "text-xs font-medium",
                  active()
                    ? currentTheme().primaryText
                    : "text-zinc-700 dark:text-zinc-300",
                )}
              >
                {p()}
              </Text>
            </View>
          );
        }}
      </Each>

      <View
        testID={props.testID ? `${props.testID}-next` : undefined}
        role="button"
        onPress={() => {
          if (cur() < total()) props.onPageChange?.(cur() + 1);
        }}
        class={cn(
          "h-8 flex-row items-center justify-center gap-1 rounded-md border border-zinc-200 px-2.5 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800",
          cur() >= total() && "opacity-40",
        )}
      >
        <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Next
        </Text>
        <Icon name="chevron-right" size={13} />
      </View>
    </View>
  );
}

export function PaginationContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1", props.class)}>{props.children}</View>;
}

export function PaginationItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("items-center justify-center", props.class)}>{props.children}</View>;
}

export function PaginationLink(props: {
  label?: string | number;
  isActive?: boolean;
  onPress?: () => void;
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role="button"
      onPress={props.onPress}
      class={cn(
        "h-8 min-w-8 items-center justify-center rounded-md px-2.5 transition-colors",
        props.isActive
          ? "border border-zinc-200 bg-white shadow-xs dark:border-zinc-700 dark:bg-zinc-900"
          : "hover:bg-zinc-100 dark:hover:bg-zinc-800",
        props.class,
      )}
    >
      <Text class={cn("text-xs font-medium", props.isActive ? "text-zinc-950 dark:text-zinc-50" : "text-zinc-600 dark:text-zinc-400")}>
        {props.children ?? (props.label !== undefined ? String(props.label) : "")}
      </Text>
    </View>
  );
}

export function PaginationPrevious(props: { onPress?: () => void; class?: string }) {
  return (
    <PaginationLink onPress={props.onPress} class={cn("flex-row gap-1 px-2.5", props.class)}>
      <Icon name="chevron-left" size={13} />
      <Text class="text-xs font-medium text-zinc-600 dark:text-zinc-400">Previous</Text>
    </PaginationLink>
  );
}

export function PaginationNext(props: { onPress?: () => void; class?: string }) {
  return (
    <PaginationLink onPress={props.onPress} class={cn("flex-row gap-1 px-2.5", props.class)}>
      <Text class="text-xs font-medium text-zinc-600 dark:text-zinc-400">Next</Text>
      <Icon name="chevron-right" size={13} />
    </PaginationLink>
  );
}

export function PaginationEllipsis(props: { class?: string }) {
  return (
    <View class={cn("size-8 items-center justify-center", props.class)}>
      <Icon name="more-horizontal" size={14} tone="muted" />
    </View>
  );
}
