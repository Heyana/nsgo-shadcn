import { LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface ResizableSplitProps {
  left: JSX.Element;
  right: JSX.Element;
  defaultRatio?: number;
  class?: string;
  testID?: string;
}

const RATIOS = [35, 50, 65];

export function ResizableSplit(props: ResizableSplitProps) {
  const ratio = signal(props.defaultRatio ?? 50);

  const cycleRatio = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    const idx = RATIOS.indexOf(ratio());
    ratio.set(RATIOS[(idx + 1) % RATIOS.length]);
  };

  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full flex-row overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <View style={{ width: `${ratio()}%` }} class="p-4">
        {props.left}
      </View>

      <View
        testID={props.testID ? `${props.testID}-handle` : undefined}
        role="button"
        onPress={cycleRatio}
        class="w-3 items-center justify-center border-x border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      >
        <Text class="text-[10px] font-bold text-zinc-400">⋮</Text>
      </View>

      <View class="flex-1 p-4">{props.right}</View>
    </View>
  );
}
