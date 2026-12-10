import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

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

const buttonContainerVariants = cva(
  "flex-row items-center justify-center gap-2 rounded-md transition-all duration-150 ease-out active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "shadow-xs",
        destructive:
          "bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500 shadow-xs",
        outline:
          "border border-zinc-200 bg-white hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800/80 shadow-xs",
        secondary:
          "bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700/80",
        ghost:
          "bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800/80",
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
      default: "",
      destructive: "text-white",
      outline: "text-zinc-900 dark:text-zinc-50",
      secondary: "text-zinc-900 dark:text-zinc-50",
      ghost: "text-zinc-900 dark:text-zinc-50",
      link: "text-zinc-900 underline dark:text-zinc-50",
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
  textClass?: string;
  testID?: string;
  accessibilityLabel?: string;
  children?: JSX.Element;
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "default";
  const size = props.size ?? "default";
  const isDisabled = () =>
    Boolean(resolve(props.disabled)) || Boolean(resolve(props.loading));

  const containerClass = () => {
    const theme = currentTheme();
    const themeDefault =
      variant === "default" ? `${theme.primaryBg} ${theme.primaryHover}` : "";
    return cn(
      buttonContainerVariants({ variant, size }),
      themeDefault,
      isDisabled() && "opacity-50",
      props.class,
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
      <If when={Boolean(resolve(props.loading))}>
        <View class="size-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" />
      </If>
      <If when={props.label !== undefined}>
        <Text class={labelClass()}>{resolve(props.label!)}</Text>
      </If>
      {props.children}
    </View>
  );
}
