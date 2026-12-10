import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import { Pagination } from "./pagination";
import { Empty } from "./empty";
import { focusRingStyle } from "../theme/tokens";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right";
  cell?: (row: T) => JSX.Element;
}

export interface DataTableProps<T extends { id: string }> {
  columns: readonly DataTableColumn<T>[];
  data: readonly T[];
  searchKey?: keyof T & string;
  searchPlaceholder?: string;
  pageSize?: number;
  selectable?: boolean;
  onSelectionChange?: (ids: string[]) => void;
  class?: string;
  className?: string;
  testID?: string;
}

export function DataTable<T extends { id: string }>(props: DataTableProps<T>) {
  const query = signal("");
  const sortKey = signal<string | null>(null);
  const sortDir = signal<"asc" | "desc">("asc");
  const page = signal(1);
  const selectedIds = signal<string[]>([]);
  const pageSize = props.pageSize ?? 5;

  const filteredAndSorted = () => {
    const q = query().trim().toLowerCase();
    let rows = [...props.data];
    if (q) {
      rows = rows.filter((row) => {
        if (props.searchKey) {
          return String(row[props.searchKey] ?? "").toLowerCase().includes(q);
        }
        return Object.values(row).some((v) => String(v ?? "").toLowerCase().includes(q));
      });
    }
    const sk = sortKey();
    if (sk) {
      const dir = sortDir() === "asc" ? 1 : -1;
      rows.sort((a, b) =>
        String((a as Record<string, unknown>)[sk] ?? "").localeCompare(
          String((b as Record<string, unknown>)[sk] ?? ""),
        ) * dir,
      );
    }
    return rows;
  };

  const totalPages = () => Math.max(1, Math.ceil(filteredAndSorted().length / pageSize));
  const pagedRows = () => {
    const p = Math.min(page(), totalPages());
    const start = (p - 1) * pageSize;
    return filteredAndSorted().slice(start, start + pageSize);
  };

  const toggleSort = (key: string) => {
    if (sortKey() === key) {
      sortDir.update((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      sortKey.set(key);
      sortDir.set("asc");
    }
  };

  const toggleRow = (id: string) => {
    selectedIds.update((list) => {
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      props.onSelectionChange?.(next);
      return next;
    });
  };

  return (
    <View testID={props.testID} class={cn("w-full gap-3", props.class, props.className)}>
      <View class="flex-row flex-wrap items-center justify-between gap-2">
        <View class="w-64 max-w-full">
          <Input
            testID={props.testID ? `${props.testID}-search` : undefined}
            value={query}
            onChange={(v) => {
              query.set(v);
              page.set(1);
            }}
            placeholder={props.searchPlaceholder ?? "Filter rows..."}
          />
        </View>
        <Text class="text-xs text-muted-foreground">
          {selectedIds().length > 0
            ? `${selectedIds().length} selected · `
            : ""}
          {filteredAndSorted().length} row(s)
        </Text>
      </View>

      <View class="w-full overflow-hidden rounded-lg border border-border">
        <View class="flex-row items-center border-b border-border bg-muted/50">
          <If when={Boolean(props.selectable)}>
            <View class="w-10 items-center justify-center py-2.5">
              <Text class="text-[11px] font-semibold text-muted-foreground">#</Text>
            </View>
          </If>
          <Each of={props.columns} key={(c) => c.key}>
            {(col) => (
              <View
                testID={props.testID ? `${props.testID}-sort-${col().key}` : undefined}
                role="button" focusable focusVisibleStyle={focusRingStyle()} accessibilityState={{ selected: sortKey() === col().key }} onPress={() => {
                  if (col().sortable) toggleSort(col().key);
                }}
                class={cn(
                  "flex-1 flex-row items-center gap-1 px-3 py-2.5",
                  col().align === "right" && "justify-end",
                )}
              >
                <Text class="text-xs font-medium text-muted-foreground">
                  {col().header}
                </Text>
                <If when={Boolean(col().sortable)}>
                  <Icon
                    name={() =>
                      sortKey() === col().key
                        ? sortDir() === "asc"
                          ? "arrow-up"
                          : "arrow-down"
                        : "arrow-up-down"
                    }
                    size={12}
                    tone="muted"
                  />
                </If>
              </View>
            )}
          </Each>
        </View>

        <If
          when={pagedRows().length > 0}
          else={
            <View class="p-4">
              <Empty title="No results" description="Try adjusting your search filter." />
            </View>
          }
        >
          <Each of={pagedRows()} key={(r) => r.id}>
            {(row) => (
              <View class="flex-row items-center border-b border-border last:border-b-0 hover:bg-muted/50">
                <If when={Boolean(props.selectable)}>
                  <View class="w-10 items-center justify-center py-2.5">
                    <Checkbox
                      testID={props.testID ? `${props.testID}-sel-${row().id}` : undefined}
                      checked={() => selectedIds().includes(row().id)}
                      onCheckedChange={() => toggleRow(row().id)}
                    />
                  </View>
                </If>
                <Each of={props.columns} key={(c) => c.key}>
                  {(col) => (
                    <View
                      class={cn(
                        "flex-1 px-3 py-2.5",
                        col().align === "right" && "items-end",
                      )}
                    >
                      <If
                        when={Boolean(col().cell)}
                        else={
                          <Text class="text-sm text-foreground">
                            {String((row() as Record<string, unknown>)[col().key] ?? "")}
                          </Text>
                        }
                      >
                        {col().cell?.(row())}
                      </If>
                    </View>
                  )}
                </Each>
              </View>
            )}
          </Each>
        </If>
      </View>

      <If when={totalPages() > 1}>
        <View class="flex-row items-center justify-end">
          <Pagination
            testID={props.testID ? `${props.testID}-pager` : undefined}
            page={page}
            totalPages={totalPages}
            onPageChange={(p) => page.set(p)}
          />
        </View>
      </If>
    </View>
  );
}
