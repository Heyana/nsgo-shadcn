import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

export type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

export type ButtonSize =
  | "default"
  | "xs"
  | "sm"
  | "lg"
  | "icon"
  | "icon-xs"
  | "icon-sm"
  | "icon-lg";

export const buttonVariants = cva(
  "flex-row items-center justify-center gap-2 rounded-md transition-all duration-150 ease-out active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary shadow-xs hover:bg-primary/90",
        destructive:
          "bg-destructive shadow-xs hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-xs hover:bg-muted",
        secondary:
          "bg-secondary hover:bg-secondary/80",
        ghost:
          "bg-transparent hover:bg-muted",
        link: "bg-transparent px-0",
      },
      size: {
        default: "h-9 px-4 py-2",
        xs: "h-6 gap-1 rounded-md px-2",
        sm: "h-8 rounded-md px-3",
        lg: "h-10 rounded-md px-6",
        icon: "size-9 p-0",
        "icon-xs": "size-6 rounded-md p-0",
        "icon-sm": "size-8 p-0",
        "icon-lg": "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const buttonTextVariants = cva("font-medium", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      destructive: "text-white",
      outline: "text-foreground",
      secondary: "text-secondary-foreground",
      ghost: "text-foreground",
      link: "text-primary underline",
    },
    size: {
      default: "text-sm",
      xs: "text-xs",
      sm: "text-xs",
      lg: "text-sm",
      icon: "text-sm",
      "icon-xs": "text-xs",
      "icon-sm": "text-xs",
      "icon-lg": "text-base",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  label?: MaybeAccessor<string>;
  disabled?: MaybeAccessor<boolean>;
  loading?: MaybeAccessor<boolean>;
  onPress?: () => void;
  class?: string;
  className?: string;
  textClass?: string;
  testID?: string;
  accessibilityLabel?: string;
  children?: JSX.Element;
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "default";
  const size = props.size ?? "default";
  const isLoading = () => Boolean(resolve(props.loading));
  const isDisabled = () => Boolean(resolve(props.disabled)) || isLoading();

  const containerClass = () => {
    const theme = currentTheme();
    const themeDefault =
      variant === "default" ? `${theme.primaryBg} ${theme.primaryHover}` : "";
    return cn(
      buttonVariants({ variant, size }),
      themeDefault,
      isDisabled() && "opacity-50",
      props.class,
      props.className,
    );
  };

  const labelClass = () => {
    const theme = currentTheme();
    const themeText = variant === "default" ? theme.primaryText : "";
    return cn(buttonTextVariants({ variant, size }), themeText, props.textClass);
  };

  return (
    <View
      testID={props.testID}
      role="button"
      focusable={!isDisabled()}
      disabled={isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      accessibilityState={{ disabled: isDisabled(), busy: isLoading() }}
      accessibilityLabel={
        props.accessibilityLabel ??
        (props.label !== undefined ? resolve(props.label) : undefined)
      }
      onPress={
        props.onPress
          ? () => {
              if (!isDisabled()) props.onPress?.();
            }
          : undefined
      }
      class={containerClass()}
    >
      <If when={isLoading()}>
        <View class="size-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" />
      </If>
      <If when={props.label !== undefined}>
        <Text class={labelClass()}>{resolve(props.label!)}</Text>
      </If>
      {props.children}
    </View>
  );
}
