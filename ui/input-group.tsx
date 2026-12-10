import { Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { Input as BaseInput } from "nsgo/base";
import { cn, cva, resolve, type MaybeAccessor } from "../lib/utils";
import { Textarea } from "./textarea";

export type InputGroupButtonSize = "xs" | "sm" | "icon-xs" | "icon-sm";

const inputGroupButtonVariants = cva(
  "flex-row items-center justify-center rounded-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800",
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

export function InputGroup(props: { class?: string; testID?: string; children?: JSX.Element }) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "w-full flex-row items-center rounded-md border border-zinc-200 bg-white px-2 shadow-xs dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      {props.children}
    </View>
  );
}

export function InputGroupAddon(props: {
  align?: "inline-start" | "inline-end" | "block-start" | "block-end";
  class?: string;
  children?: JSX.Element;
}) {
  return (
    <View class={cn("flex-row items-center gap-1.5 px-1", props.class)}>
      {props.children}
    </View>
  );
}

export function InputGroupText(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-zinc-500 dark:text-zinc-400", props.class)}>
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
  testID?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      testID={props.testID}
      role="button"
      onPress={props.onPress}
      class={cn(inputGroupButtonVariants({ size: props.size ?? "xs" }), props.class)}
    >
      <If when={Boolean(props.label)}>
        <Text class="text-xs font-medium text-zinc-700 dark:text-zinc-200">{props.label}</Text>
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
        "h-9 flex-1 bg-transparent px-1.5 text-sm text-zinc-950 dark:text-zinc-50",
        props.class,
      )}
    />
  );
}

export function InputGroupTextarea(props: {
  value?: MaybeAccessor<string>;
  placeholder?: string;
  onChange?: (value: string) => void;
  class?: string;
  testID?: string;
}) {
  return (
    <Textarea
      testID={props.testID}
      value={props.value}
      placeholder={props.placeholder}
      onChange={props.onChange}
      class={cn("border-0 bg-transparent shadow-none", props.class)}
    />
  );
}
