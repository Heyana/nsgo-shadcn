import { View } from "nsgo";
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

export interface ResizablePanelGroupProps {
  direction?: "horizontal" | "vertical";
  class?: string;
  children?: JSX.Element;
}

export function ResizablePanelGroup(props: ResizablePanelGroupProps) {
  return (
    <BaseResizablePanelGroup
      axis={props.direction ?? "horizontal"}
      class={cn("w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800", props.class)}
      handleClass="w-px bg-zinc-200 hover:bg-zinc-400 dark:bg-zinc-800 dark:hover:bg-zinc-600"
      handleThumbClass="h-6 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700"
    >
      {props.children}
    </BaseResizablePanelGroup>
  );
}

export interface ResizablePanelProps {
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  class?: string;
  children?: JSX.Element;
}

export function ResizablePanel(props: ResizablePanelProps) {
  return (
    <BaseResizablePanel
      size={props.defaultSize ?? 50}
      minSize={props.minSize}
      maxSize={props.maxSize}
      class={props.class}
    >
      {props.children}
    </BaseResizablePanel>
  );
}

export function ResizableHandle(props: { withHandle?: boolean; class?: string }) {
  return (
    <View class={cn("w-px items-center justify-center bg-zinc-200 dark:bg-zinc-800", props.class)}>
      <If when={Boolean(props.withHandle)}>
        <View class="h-4 w-3 rounded-xs border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800" />
      </If>
    </View>
  );
}
