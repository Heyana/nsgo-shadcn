import { Animated, createAnimatedValue, effect, View } from "nsgo";
import type { AnimatedValue, JSX, StyleProp, TransformStep, ViewStyle } from "nsgo";

export type MotionPreset =
  | "dialog"
  | "popover"
  | "sheet-right"
  | "sheet-left"
  | "sheet-bottom"
  | "toast"
  | "panel";

/**
 * Drives a native AnimatedValue smoothly toward a reactive numeric target using a spring.
 */
export function useSpringValue(
  target: () => number,
  options?: { stiffness?: number; damping?: number; mass?: number },
): AnimatedValue {
  const val = createAnimatedValue(target());
  let initialized = false;
  effect(() => {
    const next = target();
    if (!initialized) {
      initialized = true;
      val.set(next);
      return;
    }
    Animated.spring(val, {
      toValue: next,
      stiffness: options?.stiffness ?? 360,
      damping: options?.damping ?? 28,
      mass: options?.mass ?? 1,
    }).start();
  });
  return val;
}

export interface MotionSurfaceProps {
  preset?: MotionPreset;
  class?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  children?: JSX.Element;
}

/**
 * Native spring-driven entrance surface for modals, popovers, sheets, drawers, panels, and toasts.
 */
export function MotionSurface(props: MotionSurfaceProps) {
  const preset = props.preset ?? "popover";
  const progress = createAnimatedValue(0);
  const opacity = createAnimatedValue(0);

  effect(() => {
    const springCfg =
      preset === "dialog"
        ? { toValue: 1, stiffness: 380, damping: 28, mass: 0.9 }
        : preset === "popover" || preset === "panel"
          ? { toValue: 1, stiffness: 440, damping: 30, mass: 0.8 }
          : preset === "toast"
            ? { toValue: 1, stiffness: 360, damping: 26, mass: 0.9 }
            : { toValue: 1, stiffness: 320, damping: 30, mass: 1 };

    const fadeDuration =
      preset === "popover" || preset === "panel" ? 130 : preset === "dialog" ? 160 : 180;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: fadeDuration,
        easing: "easeOut",
      }),
      Animated.spring(progress, springCfg),
    ]).start();
  });

  const transforms: TransformStep[] = [];
  if (preset === "dialog") {
    transforms.push(
      {
        scale: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.94, 1],
        }),
      },
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [8, 0],
        }),
      },
    );
  } else if (preset === "popover" || preset === "panel") {
    transforms.push(
      {
        scale: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.96, 1],
        }),
      },
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [-5, 0],
        }),
      },
    );
  } else if (preset === "sheet-right") {
    transforms.push({
      translateX: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [28, 0],
      }),
    });
  } else if (preset === "sheet-left") {
    transforms.push({
      translateX: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [-28, 0],
      }),
    });
  } else if (preset === "sheet-bottom") {
    transforms.push({
      translateY: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [32, 0],
      }),
    });
  } else if (preset === "toast") {
    transforms.push(
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [14, 0],
        }),
      },
      {
        scale: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.96, 1],
        }),
      },
    );
  }

  return (
    <View
      testID={props.testID}
      class={props.class}
      style={[{ opacity, transform: transforms }, props.style]}
    >
      {props.children}
    </View>
  );
}
