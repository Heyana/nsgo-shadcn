import { signal, View } from "nsgo";
import { useSpringValue } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import {currentTheme, focusRingStyle } from "../theme/tokens";

export interface SwitchProps {
  checked?: MaybeAccessor<boolean>;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Switch(props: SwitchProps) {
  const internal = signal(Boolean(props.defaultChecked));
  const isOn = () =>
    props.checked !== undefined ? Boolean(resolve(props.checked)) : internal();
  const isDisabled = () => Boolean(resolve(props.disabled));
  const thumbX = useSpringValue(() => (isOn() ? 16 : 0), {
    stiffness: 460,
    damping: 28,
    mass: 0.8,
  });

  return (
    <View
      testID={props.testID}
      role="switch"
      focusable={!isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      disabled={isDisabled()}
      checked={isOn()}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityState={{ checked: isOn(), disabled: isDisabled() }}
      onPress={() => {
        if (isDisabled()) return;
        const next = !isOn();
        if (props.checked === undefined) internal.set(next);
        props.onCheckedChange?.(next);
      }}
      class={cn(
        "h-5 w-9 justify-center rounded-full p-0.5 transition-colors duration-200 ease-out",
        isOn() ? currentTheme().primaryBg : "bg-input",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      <View
        class="size-4 rounded-full bg-background shadow-xs"
        style={{ transform: [{ translateX: thumbX }] }}
      />
    </View>
  );
}
