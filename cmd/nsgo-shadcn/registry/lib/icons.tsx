import { Canvas, colorScheme, Path2D, View } from "nsgo";
import type { AnimatedNode, StyleProp, ViewStyle } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "./utils";

export type IconTone = "default" | "muted" | "inverted" | "destructive" | "success";

export const ICON_PATHS = {
  "chevron-down": ["M6 9l6 6 6-6"],
  "chevron-up": ["M18 15l-6-6-6 6"],
  "chevron-left": ["M15 18l-6-6 6-6"],
  "chevron-right": ["M9 18l6-6-6-6"],
  "chevrons-up-down": ["M7 15l5 5 5-5", "M7 9l5-5 5 5"],
  "arrow-left": ["M19 12H5", "M12 19l-7-7 7-7"],
  "arrow-right": ["M5 12h14", "M12 5l7 7-7 7"],
  "arrow-up": ["M12 19V5", "M5 12l7-7 7 7"],
  "arrow-down": ["M12 5v14", "M19 12l-7 7-7-7"],
  "arrow-up-down": ["M7 15l5 5 5-5", "M7 9l5-5 5 5"],
  check: ["M20 6L9 17l-5-5"],
  x: ["M18 6L6 18", "M6 6l12 12"],
  search: ["M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z", "M21 21l-4.35-4.35"],
  calendar: [
    "M8 2v4",
    "M16 2v4",
    "M3 10h18",
    "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  ],
  sparkles: [
    "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z",
    "M19 3v3",
    "M20.5 4.5h-3",
  ],
  inbox: [
    "M22 12h-6l-2 3h-4l-2-3H2",
    "M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z",
  ],
  folder: [
    "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
  ],
  settings: [
    "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z",
  ],
  sun: [
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
    "M12 2v2",
    "M12 20v2",
    "M4.93 4.93l1.41 1.41",
    "M17.66 17.66l1.41 1.41",
    "M2 12h2",
    "M20 12h2",
    "M6.34 17.66l-1.41 1.41",
    "M19.07 4.93l-1.41 1.41",
  ],
  moon: ["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"],
  "panel-left": [
    "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z",
    "M9 3v18",
  ],
  plus: ["M12 5v14", "M5 12h14"],
  circle: ["M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"],
  dot: ["M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"],
  "more-horizontal": [
    "M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
    "M19 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
    "M5 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  ],
} as const;

export type IconName = keyof typeof ICON_PATHS;

function resolveStrokeColor(tone: IconTone, explicitColor?: string): string {
  if (explicitColor) return explicitColor;
  const dark = colorScheme() === "dark";
  switch (tone) {
    case "muted":
      return dark ? "#a1a1aa" : "#71717a";
    case "inverted":
      return dark ? "#09090b" : "#fafafa";
    case "destructive":
      return dark ? "#f87171" : "#dc2626";
    case "success":
      return dark ? "#34d399" : "#059669";
    default:
      return dark ? "#f4f4f5" : "#18181b";
  }
}

export interface IconProps {
  name: MaybeAccessor<IconName>;
  size?: number;
  strokeWidth?: number;
  tone?: MaybeAccessor<IconTone>;
  color?: MaybeAccessor<string | undefined>;
  rotate?: AnimatedNode;
  scale?: AnimatedNode;
  class?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function Icon(props: IconProps) {
  const size = props.size ?? 14;
  const strokeWidth = props.strokeWidth ?? 2;

  const animStyle = (): ViewStyle => {
    const transforms: ({ rotate: AnimatedNode } | { scale: AnimatedNode })[] = [];
    if (props.rotate) transforms.push({ rotate: props.rotate });
    if (props.scale) transforms.push({ scale: props.scale });
    return {
      width: size,
      height: size,
      ...(transforms.length > 0 ? { transform: transforms } : {}),
    };
  };

  return (
    <View
      testID={props.testID}
      class={cn("shrink-0 items-center justify-center", props.class)}
      style={[animStyle(), props.style]}
    >
      <Canvas
        style={{ width: size, height: size }}
        draw={(cx, dims) => {
          const iconName = resolve(props.name);
          const paths = ICON_PATHS[iconName];
          if (!paths) return;
          const resolvedTone = props.tone !== undefined ? resolve(props.tone) : "default";
          const color = resolveStrokeColor(
            resolvedTone,
            props.color !== undefined ? resolve(props.color) : undefined,
          );
          const s = Math.min(dims.width, dims.height) / 24;
          cx.clearRect(0, 0, dims.width, dims.height);
          cx.save();
          cx.scale(s, s);
          cx.strokeStyle = color;
          cx.lineWidth = strokeWidth;
          cx.lineCap = "round";
          cx.lineJoin = "round";
          for (const d of paths) {
            cx.stroke(new Path2D(d));
          }
          cx.restore();
        }}
      />
    </View>
  );
}
