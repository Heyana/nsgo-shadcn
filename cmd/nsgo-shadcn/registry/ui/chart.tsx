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
