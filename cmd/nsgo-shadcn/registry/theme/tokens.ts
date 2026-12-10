import { colorScheme, signal } from "nsgo";
import type { ViewStyle } from "nsgo";

export type ThemePresetId = "zinc" | "slate" | "blue" | "emerald" | "rose";

export interface ThemePreset {
  id: ThemePresetId;
  label: string;
  primaryBg: string;
  primaryHover: string;
  primaryText: string;
  ring: string;
  accentDot: string;
  focusRingLight: string;
  focusRingDark: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  zinc: {
    id: "zinc",
    label: "Zinc (Default)",
    primaryBg: "bg-primary",
    primaryHover: "hover:bg-primary/90",
    primaryText: "text-primary-foreground",
    ring: "focus:border-ring",
    accentDot: "bg-primary",
    focusRingLight: "#18181b",
    focusRingDark: "#a1a1aa",
  },
  slate: {
    id: "slate",
    label: "Slate",
    primaryBg: "bg-slate-900 dark:bg-slate-100",
    primaryHover: "hover:bg-slate-800 dark:hover:bg-slate-200",
    primaryText: "text-slate-50 dark:text-slate-900",
    ring: "focus:border-slate-900 dark:focus:border-slate-300",
    accentDot: "bg-slate-700 dark:bg-slate-300",
    focusRingLight: "#0f172a",
    focusRingDark: "#cbd5e1",
  },
  blue: {
    id: "blue",
    label: "Blue",
    primaryBg: "bg-blue-600 dark:bg-blue-500",
    primaryHover: "hover:bg-blue-700 dark:hover:bg-blue-400",
    primaryText: "text-white dark:text-white",
    ring: "focus:border-blue-600 dark:focus:border-blue-400",
    accentDot: "bg-blue-600",
    focusRingLight: "#2563eb",
    focusRingDark: "#60a5fa",
  },
  emerald: {
    id: "emerald",
    label: "Emerald",
    primaryBg: "bg-emerald-600 dark:bg-emerald-500",
    primaryHover: "hover:bg-emerald-700 dark:hover:bg-emerald-400",
    primaryText: "text-white dark:text-zinc-950",
    ring: "focus:border-emerald-600 dark:focus:border-emerald-400",
    accentDot: "bg-emerald-600",
    focusRingLight: "#059669",
    focusRingDark: "#34d399",
  },
  rose: {
    id: "rose",
    label: "Rose",
    primaryBg: "bg-rose-600 dark:bg-rose-500",
    primaryHover: "hover:bg-rose-700 dark:hover:bg-rose-400",
    primaryText: "text-white dark:text-white",
    ring: "focus:border-rose-600 dark:focus:border-rose-400",
    accentDot: "bg-rose-600",
    focusRingLight: "#e11d48",
    focusRingDark: "#fb7185",
  },
};

export const activeThemePreset = signal<ThemePresetId>("zinc");

export function currentTheme(): ThemePreset {
  return THEME_PRESETS[activeThemePreset()];
}

/**
 * Accessible keyboard focus-visible outline style aligned with shadcn/ui ring tokens
 * and the currently active theme preset.
 */
export function focusRingStyle(): ViewStyle {
  const theme = currentTheme();
  return {
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineOffset: 2,
    outlineColor: colorScheme() === "dark" ? theme.focusRingDark : theme.focusRingLight,
  };
}
