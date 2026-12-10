import { signal, Text, View } from "nsgo";
import type { JSX, Signal } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { Label } from "./label";

export type FieldValidator<T> = (value: T) => string | null;

export const validators = {
  required(message = "This field is required."): FieldValidator<string> {
    return (v) => (v.trim().length === 0 ? message : null);
  },
  minLength(min: number, message?: string): FieldValidator<string> {
    return (v) =>
      v.trim().length < min
        ? (message ?? `Must be at least ${min} characters.`)
        : null;
  },
  email(message = "Enter a valid email address."): FieldValidator<string> {
    return (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : message;
  },
};

export interface FormState<T extends Record<string, string>> {
  values: { [K in keyof T]: Signal<string> };
  errors: { [K in keyof T]: Signal<string | null> };
  validate: () => boolean;
  reset: () => void;
  snapshot: () => T;
}

export function createForm<T extends Record<string, string>>(
  initial: T,
  rules: Partial<{ [K in keyof T]: FieldValidator<string>[] }> = {},
): FormState<T> {
  const keys = Object.keys(initial) as Array<keyof T>;
  const values = {} as { [K in keyof T]: Signal<string> };
  const errors = {} as { [K in keyof T]: Signal<string | null> };

  for (const k of keys) {
    values[k] = signal(initial[k]);
    errors[k] = signal<string | null>(null);
  }

  const validate = (): boolean => {
    let ok = true;
    for (const k of keys) {
      const fns = rules[k] ?? [];
      let err: string | null = null;
      const val = values[k]();
      for (const fn of fns) {
        err = fn(val);
        if (err) break;
      }
      errors[k].set(err);
      if (err) ok = false;
    }
    return ok;
  };

  const reset = () => {
    for (const k of keys) {
      values[k].set(initial[k]);
      errors[k].set(null);
    }
  };

  const snapshot = (): T => {
    const out = {} as T;
    for (const k of keys) out[k] = values[k]() as T[keyof T];
    return out;
  };

  return { values, errors, validate, reset, snapshot };
}

export interface FormFieldProps {
  label: string;
  description?: string;
  error?: MaybeAccessor<string | null | undefined>;
  required?: boolean;
  class?: string;
  children?: JSX.Element;
}

export function FormField(props: FormFieldProps) {
  const err = () => (props.error !== undefined ? resolve(props.error) : null);
  return (
    <View class={cn("gap-1.5", props.class)}>
      <Label text={props.label} required={props.required} />
      {props.children}
      <If when={Boolean(props.description) && !err()}>
        <Text class="text-xs text-zinc-500 dark:text-zinc-400">
          {props.description}
        </Text>
      </If>
      <If when={Boolean(err())}>
        <Text class="text-xs font-medium text-red-600 dark:text-red-400">
          {err()}
        </Text>
      </If>
    </View>
  );
}

export function Form(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-4", props.class)}>{props.children}</View>;
}

export function FormItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("gap-1.5", props.class)}>{props.children}</View>;
}

export function FormLabel(props: { text?: string; required?: boolean; class?: string; children?: JSX.Element }) {
  return (
    <Label text={props.text} required={props.required} class={props.class}>
      {props.children}
    </Label>
  );
}

export function FormControl(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full", props.class)}>{props.children}</View>;
}

export function FormDescription(props: { text?: string; class?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-xs text-zinc-500 dark:text-zinc-400", props.class)}>
      {props.text}
      {props.children}
    </Text>
  );
}

export function FormMessage(props: { error?: MaybeAccessor<string | null>; class?: string; children?: JSX.Element }) {
  const err = () => (props.error !== undefined ? resolve(props.error) : null);
  return (
    <If when={Boolean(err()) || Boolean(props.children)}>
      <Text class={cn("text-xs font-medium text-red-600 dark:text-red-400", props.class)}>
        {err() ?? ""}
        {props.children}
      </Text>
    </If>
  );
}
