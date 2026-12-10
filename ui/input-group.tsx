import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Input as BaseInput } from "nsgo/base";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { Textarea } from "./textarea";

export type InputGroupButtonSize = "xs" | "sm" | "icon-xs" | "icon-sm";

const inputGroupButtonVariants = cva(
  "flex-row items-center justify-center rounded-sm transition-colors hover:bg-muted",
  {
    variants: {
      size: {
        xs: "h-6 px-2 text-xs",
        sm: "h-7 px-2.5 text-xs",
        "icon-xs": "size-6 p-0",
        "icon-sm": "size-7 p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  },
);

export function InputGroup(props: { class?: string;
  className?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full flex-row items-center rounded-md border border-border bg-background px-2 shadow-xs",
        props.class,
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function InputGroupAddon(props: {
  align?: "inline-start" | "inline-end" | "block-start" | "block-end";
  class?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View class={cn("flex-row items-center gap-1.5 px-1", props.class, props.className)}>
      {props.children}
    </View>
  );
}

export function InputGroupText(props: { text?: string; class?: string;
  className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.class, props.className)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function InputGroupButton(props: {
  size?: InputGroupButtonSize;
  label?: string;
  onPress?: () => void;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      testID={props.testID}
      role="button"
      onPress={props.onPress}
      class={cn(inputGroupButtonVariants({ size: props.size ?? "xs" }), props.class, props.className)}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-foreground">{props.label}</Text>
      </If>
      {props.children}
    </View>
  );
}

export function InputGroupInput(props: {
  value?: MaybeAccessor<string>;
  placeholder?: string;
  disabled?: MaybeAccessor<boolean>;
  onChange?: (value: string) => void;
  onSubmit?: (text: string) => void;
  class?: string;
  className?: string;
  testID?: string;
}) {
  return (
    <BaseInput
      testID={props.testID}
      value={props.value !== undefined ? resolve(props.value) : ""}
      placeholder={props.placeholder}
      disabled={props.disabled !== undefined ? resolve(props.disabled) : undefined}
      onChange={(e) => props.onChange?.(e.value)}
      onSubmit={(e) => props.onSubmit?.(e.text)}
      class={cn(
        "h-9 flex-1 bg-transparent px-1.5 text-sm text-foreground",
        props.class,
        props.className,
      )}
    />
  );
}

export function InputGroupTextarea(props: {
  value?: MaybeAccessor<string>;
  placeholder?: string;
  onChange?: (value: string) => void;
  class?: string;
  className?: string;
  testID?: string;
}) {
  return (
    <Textarea
      testID={props.testID}
      value={props.value}
      placeholder={props.placeholder}
      onChange={props.onChange}
      class={cn("border-0 bg-transparent shadow-none", props.class, props.className)}
    />
  );
}
