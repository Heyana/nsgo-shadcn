import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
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
      <View class="w-full gap-2.5">
        <If when={Boolean(props.title)}>
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {props.title}
          </Text>
        </If>
        {props.children}
      </View>
    </BasePopover>
  );
}
