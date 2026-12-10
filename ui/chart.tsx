import type { JSX } from "nsgo";
import { signal, Text, View } from "nsgo";
import { cn } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface BarChartDatum {
  label: string;
  value: number;
}

export interface BarChartProps {
  data: readonly BarChartDatum[];
  height?: number;
  unit?: string;
  class?: string;
  testID?: string;
}

export function BarChart(props: BarChartProps) {
  const activeIdx = signal<number | null>(null);
  const maxVal = Math.max(1, ...props.data.map((d) => d.value));
  const chartHeight = props.height ?? 140;

  return (
    <View testID={props.testID} class={cn("w-full gap-3", props.class)}>
      <View class="flex-row items-center justify-between">
        <Text class="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {activeIdx() !== null
            ? `${props.data[activeIdx()!]?.label}: ${props.data[activeIdx()!]?.value}${props.unit ?? ""}`
            : "Tap any bar to inspect"}
        </Text>
        <Text class="font-mono text-[11px] text-zinc-400">
          Max: {maxVal}
          {props.unit ?? ""}
        </Text>
      </View>

      <View
        style={{ height: chartHeight }}
        class="w-full flex-row items-end gap-2 border-b border-zinc-200 pb-1 dark:border-zinc-800"
      >
        <Each of={props.data} key={(d) => d.label}>
          {(d, idx) => {
            const barH = Math.max(8, Math.round((d().value / maxVal) * (chartHeight - 28)));
            const isSel = () => activeIdx() === idx();
            return (
              <View
                testID={props.testID ? `${props.testID}-bar-${idx()}` : undefined}
                onPress={() => activeIdx.set(idx())}
                class="flex-1 items-center justify-end gap-1.5"
              >
                <View
                  style={{ height: barH }}
                  class={cn(
                    "w-full rounded-t-md transition-all duration-200",
                    isSel()
                      ? currentTheme().primaryBg
                      : "bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600",
                  )}
                />
                <Text class="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                  {d().label}
                </Text>
              </View>
            );
          }}
        </Each>
      </View>
    </View>
  );
}

export interface ChartConfig {
  [key: string]: {
    label?: string;
    color?: string;
  };
}

export function ChartContainer(props: { config?: ChartConfig; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("w-full gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </View>
  );
}

export function ChartTooltip(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class)}>{props.children}</View>;
}

export function ChartTooltipContent(props: { label?: string; value?: string | number; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-zinc-950 dark:text-zinc-50">{props.label}</Text>
      </If>
      <If when={props.value !== undefined}>
        <Text class="font-mono text-xs text-zinc-500 dark:text-zinc-400">{String(props.value)}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function ChartLegend(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row flex-wrap items-center justify-center gap-4 pt-2", props.class)}>{props.children}</View>;
}

export function ChartLegendContent(props: { items?: Array<{ label: string; colorClass?: string }>; class?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row flex-wrap items-center gap-3", props.class)}>
      <If when={Boolean(props.items)}>
        <Each of={props.items ?? []} key={(item) => item.label}>
          {(item) => (
            <View class="flex-row items-center gap-1.5">
              <View class={cn("size-2 rounded-xs", item().colorClass ?? "bg-zinc-900 dark:bg-zinc-100")} />
              <Text class="text-xs text-zinc-600 dark:text-zinc-400">{item().label}</Text>
            </View>
          )}
        </Each>
      </If>
      {props.children}
    </View>
  );
}

export function ChartStyle(_props: { id?: string; config?: ChartConfig }) {
  return <View class="hidden" />;
}
