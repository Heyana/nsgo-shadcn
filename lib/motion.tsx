import { Animated, createAnimatedValue, effect, keymap, signal, View } from "nsgo";
import type { AnimatedValue, JSX, StyleProp, TransformStep, ViewStyle } from "nsgo";
import { resolve, type MaybeAccessor } from "./utils";

export type MotionPreset =
  | "dialog"
  | "popover"
  | "sheet-right"
  | "sheet-left"
  | "sheet-top"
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

export interface PresenceState {
  /** Keeps the native node mounted until the exit animation completes. */
  mounted: () => boolean;
  /** Logical visibility fed to MotionSurface to drive enter (true) and exit (false) animations. */
  visible: () => boolean;
}

/**
 * Coordinates delayed unmounting so Overlay / Popover / Toast / Collapsible surfaces can play
 * their symmetric exit animation before being removed from the native tree.
 */
export function usePresence(
  open: MaybeAccessor<boolean>,
  exitDurationMs = 150,
): PresenceState {
  const initial = Boolean(resolve(open));
  const mounted = signal(initial);
  const visible = signal(initial);
  let timer: ReturnType<typeof setTimeout> | null = null;

  effect(() => {
    const next = Boolean(resolve(open));
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    if (next) {
      mounted.set(true);
      visible.set(true);
    } else if (mounted()) {
      visible.set(false);
      timer = setTimeout(() => {
        timer = null;
        if (!Boolean(resolve(open))) {
          mounted.set(false);
        }
      }, exitDurationMs);
    }
  });

  return {
    mounted: () => mounted(),
    visible: () => visible(),
  };
}

export interface RovingKeyboardOptions {
  active: () => boolean;
  count: () => number;
  index: () => number;
  setIndex: (idx: number) => void;
  orientation?: "vertical" | "horizontal" | "both";
  isDisabled?: (idx: number) => boolean;
  onActivate?: (idx: number) => void;
  onEscape?: () => void;
  activateOnSpace?: boolean;
  when?: "always" | "notEditing";
  overModals?: boolean;
}

/**
 * Binds arrow-key roving focus (Up/Down/Left/Right/Home/End/Enter/Space/Escape) via NSGo keymap
 * only while `active()` is true, automatically skipping disabled indices and unbinding on cleanup.
 */
export function useRovingKeyboard(opts: RovingKeyboardOptions) {
  const findEnabled = (start: number, delta: number): number => {
    const n = opts.count();
    if (n <= 0) return -1;
    let cur = ((start % n) + n) % n;
    for (let step = 0; step < n; step++) {
      if (!opts.isDisabled?.(cur)) return cur;
      cur = ((cur + delta) % n + n) % n;
    }
    return -1;
  };

  const move = (delta: number) => {
    const n = opts.count();
    if (n <= 0) return;
    const cur = opts.index();
    const base = cur < 0 || cur >= n ? (delta > 0 ? 0 : n - 1) : cur + delta;
    const next = findEnabled(base, delta);
    if (next >= 0) opts.setIndex(next);
  };

  effect(() => {
    if (!opts.active()) return;
    const orient = opts.orientation ?? "vertical";
    const bindings: Record<string, () => void> = {
      home: () => {
        const next = findEnabled(0, 1);
        if (next >= 0) opts.setIndex(next);
      },
      end: () => {
        const n = opts.count();
        if (n <= 0) return;
        const next = findEnabled(n - 1, -1);
        if (next >= 0) opts.setIndex(next);
      },
    };

    if (orient === "vertical" || orient === "both") {
      bindings.down = () => move(1);
      bindings.up = () => move(-1);
    }
    if (orient === "horizontal" || orient === "both") {
      bindings.right = () => move(1);
      bindings.left = () => move(-1);
    }
    if (opts.onActivate) {
      const activate = () => {
        const idx = opts.index();
        const n = opts.count();
        if (idx >= 0 && idx < n && !opts.isDisabled?.(idx)) {
          opts.onActivate?.(idx);
        }
      };
      bindings.enter = activate;
      if (opts.activateOnSpace) {
        bindings.space = activate;
      }
    }
    if (opts.onEscape) {
      bindings.escape = () => opts.onEscape?.();
    }

    const unbind = keymap.bind(bindings, {
      when: opts.when ?? "notEditing",
      repeat: true,
      overModals: opts.overModals ?? false,
    });
    return unbind;
  });
}

export interface MotionSurfaceProps {
  preset?: MotionPreset;
  /** Controls symmetric enter (true) and exit (false) animations. Defaults to true. */
  open?: MaybeAccessor<boolean>;
  role?: string;
  class?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  children?: JSX.Element;
}

/**
 * Native spring-driven symmetric enter/exit surface for modals, popovers, sheets, drawers,
 * menus, tooltips, panels, and toasts.
 */
export function MotionSurface(props: MotionSurfaceProps) {
  const preset = props.preset ?? "popover";
  const progress = createAnimatedValue(0);
  const opacity = createAnimatedValue(0);

  effect(() => {
    const isOpen = props.open === undefined ? true : Boolean(resolve(props.open));

    if (isOpen) {
      const springCfg =
        preset === "dialog"
          ? { toValue: 1, stiffness: 380, damping: 30, mass: 0.9 }
          : preset === "popover" || preset === "panel"
            ? { toValue: 1, stiffness: 440, damping: 30, mass: 0.8 }
            : preset === "toast"
              ? { toValue: 1, stiffness: 360, damping: 26, mass: 0.9 }
              : { toValue: 1, stiffness: 340, damping: 32, mass: 0.95 };

      const fadeDuration =
        preset === "popover" || preset === "panel"
          ? 120
          : preset === "dialog"
            ? 150
            : 170;

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: fadeDuration,
          easing: "easeOut",
        }),
        Animated.spring(progress, springCfg),
      ]).start();
    } else {
      const exitDuration =
        preset === "sheet-right" ||
        preset === "sheet-left" ||
        preset === "sheet-top" ||
        preset === "sheet-bottom"
          ? 170
          : preset === "popover" || preset === "panel"
            ? 120
            : 150;

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: exitDuration,
          easing: "easeIn",
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: exitDuration,
          easing: "easeIn",
        }),
      ]).start();
    }
  });

  const transforms: TransformStep[] = [];
  if (preset === "dialog") {
    // Matches official shadcn/ui zoom-in-95 / zoom-out-95 centered modal motion
    transforms.push({
      scale: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0.95, 1],
      }),
    });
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
          outputRange: [-4, 0],
        }),
      },
    );
  } else if (preset === "sheet-right") {
    transforms.push({
      translateX: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [320, 0],
      }),
    });
  } else if (preset === "sheet-left") {
    transforms.push({
      translateX: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [-320, 0],
      }),
    });
  } else if (preset === "sheet-top") {
    transforms.push({
      translateY: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [-260, 0],
      }),
    });
  } else if (preset === "sheet-bottom") {
    transforms.push({
      translateY: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [260, 0],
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
      role={props.role}
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
      class={props.class}
      style={[{ opacity, transform: transforms }, props.style]}
    >
      {props.children}
    </View>
  );
}
