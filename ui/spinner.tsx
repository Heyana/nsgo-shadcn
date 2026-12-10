import { View } from "nsgo";
import { cn } from "../lib/utils";

export interface SpinnerProps {
  class?: string;
  className?: string;
  testID?: string;
}

export function Spinner(props: SpinnerProps) {
  return (
    <View
      testID={props.testID}
      accessibilityLabel="Loading"
      class={cn(
        "size-4 rounded-full border-2 border-input border-t-zinc-900 animate-spin dark:border-t-zinc-100",
        props.class,
        props.className,
      )}
    />
  );
}
