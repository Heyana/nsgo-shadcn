import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import {currentTheme, focusRingStyle } from "../theme/tokens";

export interface CalendarProps {
  /** Selected date in YYYY-MM-DD format. */
  value?: MaybeAccessor<string>;
  defaultValue?: string;
  onValueChange?: (isoDate: string) => void;
  class?: string;
  className?: string;
  testID?: string;
}

export interface CalendarDayButtonProps {
  day: number | string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function CalendarDayButton(props: CalendarDayButtonProps) {
  return (
    <View
      testID={props.testID}
      role="button"
      focusable={!props.disabled}
      disabled={props.disabled}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ selected: Boolean(props.selected), disabled: Boolean(props.disabled) }}
      onPress={props.disabled ? undefined : props.onPress}
      class={cn(
        "h-8 items-center justify-center rounded-md transition-colors active:scale-95",
        props.disabled && "opacity-40",
        props.selected
          ? currentTheme().primaryBg
          : "hover:bg-muted",
        props.class,
        props.className,
      )}
    >
      <Text
        class={cn(
          "text-xs font-medium",
          props.selected
            ? currentTheme().primaryText
            : "text-foreground",
        )}
      >
        {props.children ?? props.day}
      </Text>
    </View>
  );
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function formatISO(y: number, m: number, d: number): string {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`;
}

function parseYM(iso?: string): { year: number; month: number } {
  if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const parts = iso.split("-").map(Number);
    return { year: parts[0], month: parts[1] - 1 };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}

export function Calendar(props: CalendarProps) {
  const internal = signal(props.defaultValue ?? "");
  const initial = parseYM(props.value !== undefined ? resolve(props.value) : props.defaultValue);
  const viewYear = signal(initial.year);
  const viewMonth = signal(initial.month);

  const selected = () => (props.value !== undefined ? resolve(props.value) : internal());
  const selectDate = (iso: string) => {
    if (props.value === undefined) internal.set(iso);
    props.onValueChange?.(iso);
  };

  const prevMonth = () => {
    if (viewMonth() === 0) {
      viewMonth.set(11);
      viewYear.update((y) => y - 1);
    } else {
      viewMonth.update((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth() === 11) {
      viewMonth.set(0);
      viewYear.update((y) => y + 1);
    } else {
      viewMonth.update((m) => m + 1);
    }
  };

  const cells = () => {
    const y = viewYear();
    const m = viewMonth();
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const grid: Array<{ key: string; day: number; iso: string }> = [];
    for (let i = 0; i < firstDow; i++) {
      grid.push({ key: `pad-${i}`, day: 0, iso: "" });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = formatISO(y, m, d);
      grid.push({ key: iso, day: d, iso });
    }
    return grid;
  };

  return (
    <View
      testID={props.testID}
      class={cn(
        "w-72 gap-3 rounded-xl border border-border bg-background p-3.5",
        props.class,
        props.className,
      )}
    >
      <View class="flex-row items-center justify-between">
        <View
          testID={props.testID ? `${props.testID}-prev` : undefined}
          role="button"
          focusable
          focusVisibleStyle={focusRingStyle()}
          accessibilityLabel="Previous month"
          onPress={prevMonth}
          class="size-7 items-center justify-center rounded-md border border-border hover:bg-muted active:scale-95"
        >
          <Icon name="chevron-left" size={14} />
        </View>
        <Text class="text-sm font-semibold text-foreground">
          {MONTHS[viewMonth()]} {viewYear()}
        </Text>
        <View
          testID={props.testID ? `${props.testID}-next` : undefined}
          role="button"
          focusable
          focusVisibleStyle={focusRingStyle()}
          accessibilityLabel="Next month"
          onPress={nextMonth}
          class="size-7 items-center justify-center rounded-md border border-border hover:bg-muted active:scale-95"
        >
          <Icon name="chevron-right" size={14} />
        </View>
      </View>

      <View class="grid grid-cols-7 gap-1">
        <Each of={WEEKDAYS} key={(w) => w}>
          {(w) => (
            <View class="h-7 items-center justify-center">
              <Text class="text-[11px] font-medium text-muted-foreground">{w()}</Text>
            </View>
          )}
        </Each>
        <Each of={cells()} key={(c) => c.key}>
          {(c) => (
            <If when={c().day > 0} else={<View class="h-8" />}>
              <CalendarDayButton
                testID={props.testID ? `${props.testID}-day-${c().day}` : undefined}
                day={c().day}
                selected={selected() === c().iso}
                onPress={() => selectDate(c().iso)}
              />
            </If>
          )}
        </Each>
      </View>
    </View>
  );
}
