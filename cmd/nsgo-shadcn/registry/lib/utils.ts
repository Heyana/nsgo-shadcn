export type ClassDictionary = Record<string, boolean | null | undefined>;

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassValue[];

const TEXT_SIZE_TOKENS = new Set([
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
]);

const TEXT_ALIGN_TOKENS = new Set([
  "text-left",
  "text-center",
  "text-right",
  "text-justify",
  "text-start",
  "text-end",
]);

const TEXT_WRAP_TOKENS = new Set([
  "text-wrap",
  "text-nowrap",
  "text-balance",
  "text-pretty",
]);

const TEXT_OVERFLOW_TOKENS = new Set([
  "text-ellipsis",
  "text-clip",
]);

const BORDER_WIDTH_TOKENS = new Set([
  "border",
  "border-0",
  "border-2",
  "border-4",
  "border-8",
]);

const BORDER_STYLE_TOKENS = new Set([
  "border-solid",
  "border-dashed",
  "border-dotted",
  "border-double",
  "border-hidden",
  "border-none",
]);

const DISPLAY_TOKENS = new Set([
  "block",
  "inline-block",
  "inline",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "contents",
  "hidden",
]);

const POSITION_TOKENS = new Set([
  "static",
  "fixed",
  "absolute",
  "relative",
  "sticky",
]);

const FONT_STYLE_TOKENS = new Set([
  "italic",
  "not-italic",
]);

const OVERFLOW_TOKENS = new Set([
  "overflow-auto",
  "overflow-hidden",
  "overflow-clip",
  "overflow-visible",
  "overflow-scroll",
]);

interface ConflictInfo {
  /** Primary conflict group key for this token. */
  group: string;
  /** Additional child groups invalidated when this shorthand token wins (last-write-wins). */
  overrides?: string[];
}

function conflictInfo(rawToken: string): ConflictInfo | null {
  const lastColon = rawToken.lastIndexOf(":");
  const prefix = lastColon >= 0 ? rawToken.slice(0, lastColon + 1) : "";
  const rawUtil = lastColon >= 0 ? rawToken.slice(lastColon + 1) : rawToken;
  if (!rawUtil) return null;
  const util = rawUtil.startsWith("-") ? rawUtil.slice(1) : rawUtil;

  const p = (g: string) => `${prefix}${g}`;

  if (DISPLAY_TOKENS.has(util)) return { group: p("display") };
  if (POSITION_TOKENS.has(util)) return { group: p("position") };
  if (FONT_STYLE_TOKENS.has(util)) return { group: p("font-style") };
  if (OVERFLOW_TOKENS.has(util)) return { group: p("overflow") };

  if (util.startsWith("px-")) return { group: p("px"), overrides: [p("pl"), p("pr")] };
  if (util.startsWith("py-")) return { group: p("py"), overrides: [p("pt"), p("pb")] };
  if (util.startsWith("pt-")) return { group: p("pt") };
  if (util.startsWith("pr-")) return { group: p("pr") };
  if (util.startsWith("pb-")) return { group: p("pb") };
  if (util.startsWith("pl-")) return { group: p("pl") };
  if (util.startsWith("p-")) {
    return {
      group: p("p"),
      overrides: [p("px"), p("py"), p("pt"), p("pr"), p("pb"), p("pl")],
    };
  }

  if (util.startsWith("mx-")) return { group: p("mx"), overrides: [p("ml"), p("mr")] };
  if (util.startsWith("my-")) return { group: p("my"), overrides: [p("mt"), p("mb")] };
  if (util.startsWith("mt-")) return { group: p("mt") };
  if (util.startsWith("mr-")) return { group: p("mr") };
  if (util.startsWith("mb-")) return { group: p("mb") };
  if (util.startsWith("ml-")) return { group: p("ml") };
  if (util.startsWith("m-")) {
    return {
      group: p("m"),
      overrides: [p("mx"), p("my"), p("mt"), p("mr"), p("mb"), p("ml")],
    };
  }

  if (util.startsWith("space-x-")) return { group: p("space-x") };
  if (util.startsWith("space-y-")) return { group: p("space-y") };

  if (util.startsWith("inset-x-")) return { group: p("inset-x"), overrides: [p("left"), p("right")] };
  if (util.startsWith("inset-y-")) return { group: p("inset-y"), overrides: [p("top"), p("bottom")] };
  if (util.startsWith("inset-")) {
    return {
      group: p("inset"),
      overrides: [p("inset-x"), p("inset-y"), p("top"), p("right"), p("bottom"), p("left")],
    };
  }
  if (util.startsWith("top-")) return { group: p("top") };
  if (util.startsWith("right-")) return { group: p("right") };
  if (util.startsWith("bottom-")) return { group: p("bottom") };
  if (util.startsWith("left-")) return { group: p("left") };
  if (util.startsWith("z-")) return { group: p("z") };

  if (util.startsWith("size-")) return { group: p("size"), overrides: [p("w"), p("h")] };
  if (util.startsWith("w-")) return { group: p("w") };
  if (util.startsWith("h-")) return { group: p("h") };
  if (util.startsWith("min-w-")) return { group: p("min-w") };
  if (util.startsWith("max-w-")) return { group: p("max-w") };
  if (util.startsWith("min-h-")) return { group: p("min-h") };
  if (util.startsWith("max-h-")) return { group: p("max-h") };

  if (util.startsWith("gap-x-")) return { group: p("gap-x") };
  if (util.startsWith("gap-y-")) return { group: p("gap-y") };
  if (util.startsWith("gap-")) return { group: p("gap"), overrides: [p("gap-x"), p("gap-y")] };

  if (util.startsWith("bg-")) return { group: p("bg") };
  if (util.startsWith("opacity-")) return { group: p("opacity") };
  if (util.startsWith("shadow-") || util === "shadow") return { group: p("shadow") };

  if (util.startsWith("ring-offset-")) {
    return /^ring-offset-[\d[]/.test(util) ? { group: p("ring-offset-w") } : { group: p("ring-offset-color") };
  }
  if (util === "ring" || util.startsWith("ring-")) {
    return util === "ring" || /^ring-[\d[]/.test(util) ? { group: p("ring-w") } : { group: p("ring-color") };
  }
  if (util === "outline" || util === "outline-none" || util.startsWith("outline-")) {
    if (util.startsWith("outline-offset-")) return { group: p("outline-offset") };
    if (util === "outline-none" || util === "outline" || util === "outline-dashed" || util === "outline-dotted" || util === "outline-double") {
      return { group: p("outline-style") };
    }
    return /^outline-[\d[]/.test(util) ? { group: p("outline-w") } : { group: p("outline-color") };
  }

  if (util === "rounded" || util.startsWith("rounded-")) {
    const rest = util.slice(8);
    if (
      rest.startsWith("t-") ||
      rest.startsWith("b-") ||
      rest.startsWith("l-") ||
      rest.startsWith("r-") ||
      rest.startsWith("tl-") ||
      rest.startsWith("tr-") ||
      rest.startsWith("bl-") ||
      rest.startsWith("br-")
    ) {
      return { group: p(`rounded-${rest.split("-")[0]}`) };
    }
    return {
      group: p("rounded"),
      overrides: [
        p("rounded-t"),
        p("rounded-b"),
        p("rounded-l"),
        p("rounded-r"),
        p("rounded-tl"),
        p("rounded-tr"),
        p("rounded-bl"),
        p("rounded-br"),
      ],
    };
  }

  if (util.startsWith("text-")) {
    if (TEXT_SIZE_TOKENS.has(util) || /^text-\[[\d.]/.test(util)) {
      return { group: p("text-size") };
    }
    if (TEXT_ALIGN_TOKENS.has(util)) {
      return { group: p("text-align") };
    }
    if (TEXT_WRAP_TOKENS.has(util)) {
      return { group: p("text-wrap") };
    }
    if (TEXT_OVERFLOW_TOKENS.has(util)) {
      return { group: p("text-overflow") };
    }
    return { group: p("text-color") };
  }
  if (util === "underline" || util === "overline" || util === "line-through" || util === "no-underline") {
    return { group: p("text-decoration") };
  }
  if (util.startsWith("leading-")) return { group: p("leading") };
  if (util.startsWith("tracking-")) return { group: p("tracking") };

  if (BORDER_WIDTH_TOKENS.has(util) || /^border-\[[\d.]/.test(util)) return { group: p("border-w") };
  if (BORDER_STYLE_TOKENS.has(util)) return { group: p("border-style") };
  if (util.startsWith("border-x-") || util === "border-x") return { group: p("border-x"), overrides: [p("border-l"), p("border-r")] };
  if (util.startsWith("border-y-") || util === "border-y") return { group: p("border-y"), overrides: [p("border-t"), p("border-b")] };
  if (util.startsWith("border-t-") || util === "border-t") return { group: p("border-t") };
  if (util.startsWith("border-b-") || util === "border-b") return { group: p("border-b") };
  if (util.startsWith("border-l-") || util === "border-l") return { group: p("border-l") };
  if (util.startsWith("border-r-") || util === "border-r") return { group: p("border-r") };
  if (util.startsWith("border-")) return { group: p("border-color") };

  if (util.startsWith("font-")) {
    if (
      util === "font-sans" ||
      util === "font-serif" ||
      util === "font-mono"
    ) {
      return { group: p("font-family") };
    }
    return { group: p("font-weight") };
  }

  if (util.startsWith("items-")) return { group: p("items") };
  if (util.startsWith("justify-")) return { group: p("justify") };
  if (util.startsWith("self-")) return { group: p("self") };
  if (util.startsWith("content-")) return { group: p("content") };
  if (util.startsWith("place-")) return { group: p("place") };
  if (util.startsWith("order-")) return { group: p("order") };
  if (util === "flex-row" || util === "flex-col" || util === "flex-row-reverse" || util === "flex-col-reverse") {
    return { group: p("flex-dir") };
  }
  if (util === "flex-wrap" || util === "flex-wrap-reverse" || util === "flex-nowrap") {
    return { group: p("flex-wrap") };
  }
  if (util === "flex-1" || util === "flex-auto" || util === "flex-initial" || util === "flex-none") {
    return { group: p("flex") };
  }
  if (util === "grow" || util.startsWith("grow-")) return { group: p("grow") };
  if (util === "shrink" || util.startsWith("shrink-")) return { group: p("shrink") };
  if (util.startsWith("basis-")) return { group: p("basis") };
  if (util.startsWith("grid-cols-")) return { group: p("grid-cols") };
  if (util.startsWith("col-span-")) return { group: p("col-span") };
  if (util.startsWith("row-span-")) return { group: p("row-span") };

  if (util.startsWith("cursor-")) return { group: p("cursor") };
  if (util.startsWith("pointer-events-")) return { group: p("pointer-events") };
  if (util.startsWith("select-")) return { group: p("select") };
  if (util === "transition" || util.startsWith("transition-")) return { group: p("transition") };
  if (util.startsWith("duration-")) return { group: p("duration") };
  if (util.startsWith("ease-")) return { group: p("ease") };
  if (util.startsWith("animate-")) return { group: p("animate") };

  return null;
}

/**
 * Joins and deduplicates Tailwind class names without Node/npm runtime dependencies.
 * Supports strings, arrays, and clsx-style object maps with last-write-wins conflict merging.
 */
export function cn(...inputs: ClassValue[]): string {
  const rawTokens: string[] = [];
  const visit = (val: ClassValue) => {
    if (!val || typeof val === "boolean") return;
    if (Array.isArray(val)) {
      for (const item of val) visit(item);
      return;
    }
    if (typeof val === "object") {
      for (const key of Object.keys(val)) {
        if (val[key]) {
          for (const part of key.trim().split(/\s+/)) {
            if (part) rawTokens.push(part);
          }
        }
      }
      return;
    }
    const s = String(val).trim();
    if (!s) return;
    for (const part of s.split(/\s+/)) {
      if (part) rawTokens.push(part);
    }
  };
  for (const input of inputs) visit(input);

  const seenGroups = new Set<string>();
  const seenExact = new Set<string>();
  const dedupedReverse: string[] = [];

  for (let i = rawTokens.length - 1; i >= 0; i--) {
    const tok = rawTokens[i];
    if (seenExact.has(tok)) continue;
    const info = conflictInfo(tok);
    if (info !== null) {
      if (seenGroups.has(info.group)) continue;
      seenGroups.add(info.group);
      if (info.overrides) {
        for (const childGroup of info.overrides) {
          seenGroups.add(childGroup);
        }
      }
    }
    seenExact.add(tok);
    dedupedReverse.push(tok);
  }

  dedupedReverse.reverse();
  return dedupedReverse.join(" ");
}

type VariantRecord = Record<string, Record<string, string>>;

export type VariantSelection<V extends VariantRecord> = {
  [K in keyof V]?: keyof V[K];
};

export interface CVAConfig<V extends VariantRecord> {
  variants?: V;
  defaultVariants?: VariantSelection<V>;
  compoundVariants?: Array<VariantSelection<V> & { class?: string; className?: string }>;
}

export type VariantProps<T extends (...args: never[]) => unknown> =
  Parameters<T>[0] extends infer P
    ? P extends Record<string, unknown>
      ? Omit<P, "class" | "className">
      : Record<string, never>
    : Record<string, never>;

/**
 * Zero-dependency Class Variance Authority (cva) for NSGo TSX (Goja-safe).
 */
export function cva<V extends VariantRecord>(
  base: string,
  config?: CVAConfig<V>,
) {
  return (
    props?: VariantSelection<V> & { class?: string; className?: string },
  ): string => {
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
          if (key === "class" || key === "className") continue;
          const k = key as keyof V;
          const expected = compound[k];
          const actual = props?.[k] ?? defaults?.[k];
          if (actual !== expected) {
            matched = false;
            break;
          }
        }
        if (matched) {
          if (compound.class) classes.push(compound.class);
          if (compound.className) classes.push(compound.className);
        }
      }
    }

    if (props?.class) classes.push(props.class);
    if (props?.className) classes.push(props.className);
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
