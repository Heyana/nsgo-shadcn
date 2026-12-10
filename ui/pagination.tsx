import type { JSX } from "nsgo";
import { Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import {currentTheme, focusRingStyle } from "../theme/tokens";

export interface PaginationProps {
  page: MaybeAccessor<number>;
  totalPages: MaybeAccessor<number>;
  onPageChange?: (page: number) => void;
  class?: string;
  className?: string;
  testID?: string;
}

export function Pagination(props: PaginationProps) {
  const total = () => Math.max(1, resolve(props.totalPages));
  const cur = () => Math.max(1, Math.min(total(), resolve(props.page)));
  const pages = () => Array.from({ length: total() }, (_, i) => i + 1);

  return (
    <View testID={props.testID} class={cn("flex-row items-center gap-1", props.class, props.className)}>
      <View
        testID={props.testID ? `${props.testID}-prev` : undefined}
        role="button"
        focusable={cur() > 1}
        disabled={cur() <= 1}
        focusVisibleStyle={focusRingStyle()}
        accessibilityState={{ disabled: cur() <= 1 }}
        onPress={() => {
          if (cur() > 1) props.onPageChange?.(cur() - 1);
        }}
        class={cn(
          "h-8 flex-row items-center justify-center gap-1 rounded-md border border-border px-2.5 hover:bg-muted active:scale-95",
          cur() <= 1 && "opacity-40",
        )}
      >
        <Icon name="chevron-left" size={13} />
        <Text class="text-xs font-medium text-foreground">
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
              focusable
              focusVisibleStyle={focusRingStyle()}
              accessibilityState={{ selected: active() }}
              onPress={() => props.onPageChange?.(p())}
              class={cn(
                "size-8 items-center justify-center rounded-md transition-all active:scale-95",
                active()
                  ? currentTheme().primaryBg
                  : "border border-transparent hover:bg-muted",
              )}
            >
              <Text
                class={cn(
                  "text-xs font-medium",
                  active()
                    ? currentTheme().primaryText
                    : "text-foreground",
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
        focusable={cur() < total()}
        disabled={cur() >= total()}
        focusVisibleStyle={focusRingStyle()}
        accessibilityState={{ disabled: cur() >= total() }}
        onPress={() => {
          if (cur() < total()) props.onPageChange?.(cur() + 1);
        }}
        class={cn(
          "h-8 flex-row items-center justify-center gap-1 rounded-md border border-border px-2.5 hover:bg-muted active:scale-95",
          cur() >= total() && "opacity-40",
        )}
      >
        <Text class="text-xs font-medium text-foreground">
          Next
        </Text>
        <Icon name="chevron-right" size={13} />
      </View>
    </View>
  );
}

export function PaginationContent(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row items-center gap-1", props.class, props.className)}>{props.children}</View>;
}

export function PaginationItem(props: { class?: string;
  className?: string; children?: JSX.Element }) {
  return <View class={cn("items-center justify-center", props.class, props.className)}>{props.children}</View>;
}

export function PaginationLink(props: {
  label?: string | number;
  isActive?: boolean;
  onPress?: () => void;
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ selected: Boolean(props.isActive) }}
      onPress={props.onPress}
      class={cn(
        "h-8 min-w-8 items-center justify-center rounded-md px-2.5 transition-colors",
        props.isActive
          ? "border border-border bg-card shadow-xs"
          : "hover:bg-muted",
        props.class,
        props.className,
      )}
    >
      <Text class={cn("text-xs font-medium", props.isActive ? "text-foreground" : "text-muted-foreground")}>
        {props.children ?? (props.label !== undefined ? String(props.label) : "")}
      </Text>
    </View>
  );
}

export function PaginationPrevious(props: { onPress?: () => void; class?: string; className?: string }) {
  return (
    <PaginationLink onPress={props.onPress} class={cn("flex-row gap-1 px-2.5", props.class, props.className)}>
      <Icon name="chevron-left" size={13} />
      <Text class="text-xs font-medium text-muted-foreground">Previous</Text>
    </PaginationLink>
  );
}

export function PaginationNext(props: { onPress?: () => void; class?: string; className?: string }) {
  return (
    <PaginationLink onPress={props.onPress} class={cn("flex-row gap-1 px-2.5", props.class, props.className)}>
      <Text class="text-xs font-medium text-muted-foreground">Next</Text>
      <Icon name="chevron-right" size={13} />
    </PaginationLink>
  );
}

export function PaginationEllipsis(props: { class?: string; className?: string }) {
  return (
    <View class={cn("size-8 items-center justify-center", props.class, props.className)}>
      <Icon name="more-horizontal" size={14} tone="muted" />
    </View>
  );
}
