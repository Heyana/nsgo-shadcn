import { Text, View } from "nsgo";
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
          "h-8 items-center justify-center rounded-md border border-zinc-200 px-2.5 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800",
          cur() <= 1 && "opacity-40",
        )}
      >
        <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          ← Prev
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
          "h-8 items-center justify-center rounded-md border border-zinc-200 px-2.5 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800",
          cur() >= total() && "opacity-40",
        )}
      >
        <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Next →
        </Text>
      </View>
    </View>
  );
}
