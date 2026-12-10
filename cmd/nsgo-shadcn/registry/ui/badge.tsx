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

export const badgeVariants = cva(
  "self-start flex-row items-center justify-center rounded-md border px-2 py-0.5",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary",
        secondary: "border-transparent bg-secondary",
        destructive: "border-transparent bg-destructive",
        outline: "border-border bg-transparent",
        ghost: "border-transparent bg-transparent hover:bg-muted",
        link: "border-transparent bg-transparent px-0",
        success: "border-transparent bg-success/15",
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
      default: "text-primary-foreground",
      secondary: "text-secondary-foreground",
      destructive: "text-white",
      outline: "text-foreground",
      ghost: "text-muted-foreground",
      link: "text-primary underline",
      success: "text-success",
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
  className?: string;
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
      props.className,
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
