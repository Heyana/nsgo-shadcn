import { signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { focusRingStyle } from "../theme/tokens";

export type ToggleVariant = "default" | "outline";
export type ToggleSize = "default" | "sm" | "lg";

export const toggleVariants = cva(
  "flex-row items-center justify-center gap-1.5 rounded-md transition-all duration-150 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default: "bg-transparent hover:bg-muted",
        outline: "border border-input bg-transparent hover:bg-muted",
      },
      size: {
        default: "h-9 px-3",
        sm: "h-8 px-2.5",
        lg: "h-10 px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ToggleProps {
  pressed?: MaybeAccessor<boolean>;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
  label?: MaybeAccessor<string>;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
  children?: JSX.Element;
}

export function Toggle(props: ToggleProps) {
  const internal = signal(Boolean(props.defaultPressed));
  const isPressed = () =>
    props.pressed !== undefined ? Boolean(resolve(props.pressed)) : internal();
  const isDisabled = () => Boolean(resolve(props.disabled));

  return (
    <View
      testID={props.testID}
      role="button"
      focusable={!isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      disabled={isDisabled()}
      accessibilityLabel={
        props.accessibilityLabel ??
        (props.label !== undefined ? resolve(props.label) : undefined)
      }
      accessibilityState={{ pressed: isPressed(), disabled: isDisabled() }}
      onPress={() => {
        if (isDisabled()) return;
        const next = !isPressed();
        if (props.pressed === undefined) internal.set(next);
        props.onPressedChange?.(next);
      }}
      class={cn(
        toggleVariants({
          variant: props.variant ?? "default",
          size: props.size ?? "default",
        }),
        isPressed() && "bg-muted",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      <If when={props.label !== undefined}>
        <Text
          class={cn(
            "text-xs font-medium",
            isPressed() ? "text-accent-foreground" : "text-muted-foreground",
          )}
        >
          {resolve(props.label!)}
        </Text>
      </If>
      {props.children}
    </View>
  );
}
