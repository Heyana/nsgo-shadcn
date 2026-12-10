import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
import { MotionSurface } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface PopoverProps {
  trigger: JSX.Element;
  open?: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  placement?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Popover(props: PopoverProps) {
  const internal = signal(false);
  const isOpen = () =>
    props.open !== undefined ? Boolean(resolve(props.open)) : internal();

  return (
    <BasePopover
      testID={props.testID}
      open={isOpen()}
      onPress
      placement={props.placement ?? "bottom"}
      align={props.align ?? "center"}
      offset={6}
      closeOnPressOutside
      closeOnEscape
      onOpenChange={(e) => {
        if (props.open === undefined) internal.set(e.open);
        props.onOpenChange?.(e.open);
      }}
      popupClass={cn(
        "w-72 rounded-lg border border-zinc-200 bg-white p-4 shadow-md dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
      trigger={props.trigger}
    >
      <MotionSurface preset="popover" class="w-full gap-2.5">
        <If when={Boolean(props.title)}>
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {props.title}
          </Text>
        </If>
        {props.children}
      </MotionSurface>
    </BasePopover>
  );
}

export function PopoverTrigger(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return <View role="button" onPress={props.onPress} class={props.class}>{props.children}</View>;
}

export function PopoverAnchor(props: { class?: string; children?: JSX.Element }) {
  return <View class={props.class}>{props.children}</View>;
}

export function PopoverContent(props: { class?: string; children?: JSX.Element }) {
  return (
    <MotionSurface preset="popover" class={cn("w-72 gap-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-md dark:border-zinc-800 dark:bg-zinc-950", props.class)}>
      {props.children}
    </MotionSurface>
  );
}

export function PopoverHeader(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1", props.class)}>{props.children}</View>;
}

export function PopoverTitle(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("text-sm font-semibold text-zinc-950 dark:text-zinc-50", props.class)}>{props.text}{props.children}</Text>;
}

export function PopoverDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return <Text class={cn("text-xs text-zinc-500 dark:text-zinc-400", props.class)}>{props.text}{props.children}</Text>;
}
