export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[];

/**
 * Joins Tailwind class names cleanly without Node/npm runtime dependencies.
 * Later classes naturally override earlier ones in NSGo's Tailwind compiler.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  const visit = (val: ClassValue) => {
    if (!val || typeof val === "boolean") return;
    if (Array.isArray(val)) {
      for (const item of val) visit(item);
      return;
    }
    const s = String(val).trim();
    if (s) out.push(s);
  };
  for (const input of inputs) visit(input);
  return out.join(" ");
}

type VariantRecord = Record<string, Record<string, string>>;

export type VariantSelection<V extends VariantRecord> = {
  [K in keyof V]?: keyof V[K];
};

export interface CVAConfig<V extends VariantRecord> {
  variants?: V;
  defaultVariants?: VariantSelection<V>;
  compoundVariants?: Array<VariantSelection<V> & { class: string }>;
}

/**
 * Zero-dependency Class Variance Authority (cva) for NSGo TSX (Goja-safe).
 */
export function cva<V extends VariantRecord>(
  base: string,
  config?: CVAConfig<V>,
) {
  return (props?: VariantSelection<V> & { class?: string }): string => {
    const classes: string[] = [base];
    const variants = config?.variants;
    const defaults = config?.defaultVariants;

    if (variants) {
      for (const key of Object.keys(variants) as Array<keyof V>) {
        const selected = props?.[key] ?? defaults?.[key];
        if (selected !== undefined) {
          const val = variants[key]?.[selected as string];
          if (val) classes.push(val);
        }
      }
    }

    if (config?.compoundVariants) {
      for (const compound of config.compoundVariants) {
        let matched = true;
        for (const key of Object.keys(compound)) {
          if (key === "class") continue;
          const k = key as keyof V;
          const expected = compound[k];
          const actual = props?.[k] ?? defaults?.[k];
          if (actual !== expected) {
            matched = false;
            break;
          }
        }
        if (matched && compound.class) {
          classes.push(compound.class);
        }
      }
    }

    if (props?.class) classes.push(props.class);
    return cn(...classes);
  };
}

/**
 * Helper to resolve either a static value or a reactive signal/accessor.
 */
export type MaybeAccessor<T> = T | (() => T);

export function resolve<T>(value: MaybeAccessor<T>): T {
  return typeof value === "function" ? (value as () => T)() : value;
}
