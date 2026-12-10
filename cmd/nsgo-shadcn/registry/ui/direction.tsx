import { context, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";

export type Direction = "ltr" | "rtl";

const DirectionCtx = context<Direction>("ltr");

export function useDirection(): Direction {
  return DirectionCtx();
}

export interface DirectionProviderProps {
  dir?: Direction;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function DirectionProvider(props: DirectionProviderProps) {
  const dir = props.dir ?? "ltr";
  return (
    <DirectionCtx.Provider value={dir}>
      <View class={cn(dir === "rtl" ? "items-end" : "items-start", props.class, props.className)}>
        {props.children}
      </View>
    </DirectionCtx.Provider>
  );
}
