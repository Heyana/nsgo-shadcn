import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost"
  | "link"
  | "success";

const badgeVariants = cva(
  "self-start flex-row items-center justify-center rounded-md border px-2 py-0.5",
  {
    variants: {
      variant: {
        default: "border-transparent",
        secondary:
          "border-transparent bg-zinc-100 dark:bg-zinc-800",
        destructive:
          "border-transparent bg-red-600 dark:bg-red-600/90",
        outline:
          "border-zinc-200 bg-transparent dark:border-zinc-800",
        ghost:
          "border-transparent bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800",
        link:
          "border-transparent bg-transparent px-0",
        success:
          "border-transparent bg-emerald-100 dark:bg-emerald-950/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const badgeTextVariants = cva("text-xs font-semibold", {
  variants: {
    variant: {
      default: "",
      secondary: "text-zinc-900 dark:text-zinc-50",
      destructive: "text-white",
      outline: "text-zinc-900 dark:text-zinc-50",
      ghost: "text-zinc-700 dark:text-zinc-300",
      link: "text-zinc-900 underline dark:text-zinc-50",
      success: "text-emerald-700 dark:text-emerald-300",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface BadgeProps {
  variant?: BadgeVariant;
  label?: MaybeAccessor<string>;
  class?: string;
  textClass?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Badge(props: BadgeProps) {
  const variant = props.variant ?? "default";
  const boxClass = () => {
    const theme = currentTheme();
    return cn(
      badgeVariants({ variant }),
      variant === "default" && theme.primaryBg,
      props.class,
    );
  };
  const txtClass = () => {
    const theme = currentTheme();
    return cn(
      badgeTextVariants({ variant }),
      variant === "default" && theme.primaryText,
      props.textClass,
    );
  };

  return (
    <View testID={props.testID} class={boxClass()}>
      <If when={props.label !== undefined}>
        <Text class={txtClass()}>{resolve(props.label!)}</Text>
      </If>
      {props.children}
    </View>
  );
}
