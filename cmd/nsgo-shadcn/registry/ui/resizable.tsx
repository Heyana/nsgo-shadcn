import {
  ResizablePanel as BaseResizablePanel,
  ResizablePanelGroup as BaseResizablePanelGroup,
} from "nsgo/base";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface ResizableSplitProps {
  left: JSX.Element;
  right: JSX.Element;
  axis?: "horizontal" | "vertical";
  defaultRatio?: number;
  minSize?: number;
  class?: string;
  testID?: string;
}

export function ResizableSplit(props: ResizableSplitProps) {
  const leftSize = props.defaultRatio ?? 50;
  const rightSize = 100 - leftSize;
  const min = props.minSize ?? 20;

  return (
    <BaseResizablePanelGroup
      testID={props.testID}
      axis={props.axis ?? "horizontal"}
      class={cn(
        "w-full overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
      handleClass="w-px bg-zinc-200 hover:bg-zinc-400 dark:bg-zinc-800 dark:hover:bg-zinc-600"
      handleThumbClass="h-6 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700"
    >
      <BaseResizablePanel size={leftSize} minSize={min} class="p-4">
        {props.left}
      </BaseResizablePanel>
      <BaseResizablePanel size={rightSize} minSize={min} class="p-4">
        {props.right}
      </BaseResizablePanel>
    </BaseResizablePanelGroup>
  );
}
