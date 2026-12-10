import { View } from "nsgo";
import {
  ResizablePanel as BaseResizablePanel,
  ResizablePanelGroup as BaseResizablePanelGroup,
} from "nsgo/base";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export interface ResizableSplitProps {
  left: JSX.Element;
  right: JSX.Element;
  axis?: "horizontal" | "vertical";
  defaultRatio?: number;
  minSize?: number;
  class?: string;
  className?: string;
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
        "w-full overflow-hidden rounded-lg border border-border bg-background",
        props.class,
        props.className,
      )}
      handleClass="w-px bg-muted hover:bg-muted-foreground/50"
      handleThumbClass="h-6 w-1 rounded-full bg-muted-foreground/30"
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
  className?: string;
  children?: JSX.Element;
}

export function ResizablePanelGroup(props: ResizablePanelGroupProps) {
  return (
    <BaseResizablePanelGroup
      axis={props.direction ?? "horizontal"}
      class={cn("w-full overflow-hidden rounded-xl border border-border", props.class, props.className)}
      handleClass="w-px bg-muted hover:bg-muted-foreground/50"
      handleThumbClass="h-6 w-1 rounded-full bg-muted-foreground/30"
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
  className?: string;
  children?: JSX.Element;
}

export function ResizablePanel(props: ResizablePanelProps) {
  return (
    <BaseResizablePanel
      size={props.defaultSize ?? 50}
      minSize={props.minSize}
      maxSize={props.maxSize}
      class={cn(props.class, props.className)}
    >
      {props.children}
    </BaseResizablePanel>
  );
}

export function ResizableHandle(props: { withHandle?: boolean; class?: string; className?: string }) {
  return (
    <View role="adjustable" focusable focusVisibleStyle={focusRingStyle()} accessibilityState={{ disabled: false }} class={cn("w-px items-center justify-center bg-muted", props.class, props.className)}>
      <If when={Boolean(props.withHandle)}>
        <View class="h-4 w-3 rounded-xs border border-border bg-muted" />
      </If>
    </View>
  );
}
