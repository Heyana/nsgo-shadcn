import { View } from "nsgo";
import { cn } from "../lib/utils";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  class?: string;
}

export function Separator(props: SeparatorProps) {
  const vertical = props.orientation === "vertical";
  return (
    <View
      class={cn(
        "bg-zinc-200 dark:bg-zinc-800",
        vertical ? "h-full w-px" : "h-px w-full",
        props.class,
      )}
    />
  );
}
