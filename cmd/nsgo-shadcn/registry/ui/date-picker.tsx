import { signal, Text, View } from "nsgo";
import { Popover as BasePopover } from "nsgo/base";
import { Icon } from "../lib/icons";
import { MotionSurface, usePresence } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { Calendar } from "./calendar";
import { focusRingStyle } from "../theme/tokens";

export interface DatePickerProps {
  value: MaybeAccessor<string>;
  onValueChange?: (isoDate: string) => void;
  placeholder?: string;
  class?: string;
  className?: string;
  testID?: string;
}

export function DatePicker(props: DatePickerProps) {
  const open = signal(false);
  const presence = usePresence(open, 130);
  const current = () => resolve(props.value);

  return (
    <BasePopover
      testID={props.testID ? `${props.testID}-popover` : undefined}
      open={presence.mounted()}
      onPress
      placement="bottom"
      align="start"
      offset={6}
      closeOnPressOutside
      closeOnEscape
      onOpenChange={(e) => open.set(e.open)}
      popupClass="rounded-xl shadow-md"
      trigger={
        <View
          testID={props.testID}
          role="button"
          focusable
          focusVisibleStyle={focusRingStyle()}
          accessibilityState={{ expanded: open() }}
          class={cn(
            "h-9 w-full flex-row items-center justify-between rounded-md border border-border bg-background px-3 shadow-xs transition-colors hover:bg-muted/50",
            props.class,
            props.className,
          )}
        >
          <Text
            class={cn(
              "font-mono text-xs",
              current()
                ? "text-foreground"
                : "text-muted-foreground",
            )}
          >
            {current() || (props.placeholder ?? "Pick a date")}
          </Text>
          <Icon name="calendar" size={14} tone="muted" />
        </View>
      }
    >
      <MotionSurface open={presence.visible} preset="popover">
        <Calendar
          testID={props.testID ? `${props.testID}-cal` : undefined}
          value={props.value}
          onValueChange={(iso) => {
            props.onValueChange?.(iso);
            open.set(false);
          }}
        />
      </MotionSurface>
    </BasePopover>
  );
}
