import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Dialog as BaseDialog } from "nsgo/base";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";

export interface PopoverProps {
  open: MaybeAccessor<boolean>;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Popover(props: PopoverProps) {
  return (
    <BaseDialog
      testID={props.testID}
      open={resolve(props.open)}
      animation="fade"
      onOpenChange={(e) => props.onOpenChange?.(e.open)}
      backdropClass="bg-black/20"
      class="items-center justify-center p-4"
    >
      <View
        class={cn(
          "w-72 gap-2.5 rounded-xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950",
          props.class,
        )}
      >
        <If when={Boolean(props.title)}>
          <Text class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {props.title}
          </Text>
        </If>
        {props.children}
      </View>
    </BaseDialog>
  );
}
