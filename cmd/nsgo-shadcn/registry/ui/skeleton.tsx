import { View } from "nsgo";
import { cn } from "../lib/utils";

export interface SkeletonProps {
  class?: string;
  className?: string;
}

export function Skeleton(props: SkeletonProps) {
  return (
    <View
      class={cn(
        "animate-pulse rounded-md bg-muted",
        props.class,
        props.className,
      )}
    />
  );
}
