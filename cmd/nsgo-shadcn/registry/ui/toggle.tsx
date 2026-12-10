import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";

export type ToggleVariant = "default" | "outline";
export type ToggleSize = "default" | "sm" | "lg";

const toggleVariants = cva(
  "flex-row items-center justify-center gap-1.5 rounded-md transition-all duration-150 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default: "bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800",
        outline:
          "border border-zinc-200 bg-transparent hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800",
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
  pressed: MaybeAccessor<boolean>;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
  label?: MaybeAccessor<string>;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Toggle(props: ToggleProps) {
  const isPressed = () => Boolean(resolve(props.pressed));
  const isDisabled = () => Boolean(resolve(props.disabled));

  return (
    <View
      testID={props.testID}
      role="button"
      onPress={() => {
        if (!isDisabled()) props.onPressedChange?.(!isPressed());
      }}
      class={cn(
        toggleVariants({
          variant: props.variant ?? "default",
          size: props.size ?? "default",
        }),
        isPressed() && "bg-zinc-200 dark:bg-zinc-800",
        isDisabled() && "opacity-50",
        props.class,
      )}
    >
      <If when={props.label !== undefined}>
        <Text
          class={cn(
            "text-xs font-medium",
            isPressed()
              ? "text-zinc-950 dark:text-zinc-50"
              : "text-zinc-600 dark:text-zinc-400",
          )}
        >
          {resolve(props.label!)}
        </Text>
      </If>
      {props.children}
    </View>
  );
}
