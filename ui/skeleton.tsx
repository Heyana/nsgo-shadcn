import { View } from "nsgo";
import { cn } from "../lib/utils";

export interface SkeletonProps {
  class?: string;
}

export function Skeleton(props: SkeletonProps) {
  return (
    <View
      class={cn(
        "animate-pulse rounded-md bg-zinc-200/80 dark:bg-zinc-800/80",
        props.class,
      )}
    />
  );
}
