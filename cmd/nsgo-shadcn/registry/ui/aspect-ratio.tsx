import { View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export interface AspectRatioProps {
  ratio?: number;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function AspectRatio(props: AspectRatioProps) {
  return (
    <View
      testID={props.testID}
      style={{ aspectRatio: props.ratio ?? 16 / 9 }}
      class={cn("w-full overflow-hidden rounded-lg", props.class, props.className)}
    >
      {props.children}
    </View>
  );
}
