import { signal, Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { useSpringValue } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import {currentTheme, focusRingStyle } from "../theme/tokens";

export interface CheckboxProps {
  checked?: MaybeAccessor<boolean>;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: MaybeAccessor<boolean>;
  label?: string;
  class?: string;
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Checkbox(props: CheckboxProps) {
  const internal = signal(Boolean(props.defaultChecked));
  const isChecked = () =>
    props.checked !== undefined ? Boolean(resolve(props.checked)) : internal();
  const isDisabled = () => Boolean(resolve(props.disabled));
  const checkScale = useSpringValue(() => (isChecked() ? 1 : 0.4), {
    stiffness: 480,
    damping: 24,
    mass: 0.7,
  });

  const toggle = () => {
    if (isDisabled()) return;
    const next = !isChecked();
    if (props.checked === undefined) internal.set(next);
    props.onCheckedChange?.(next);
  };

  return (
    <View
      testID={props.testID}
      role="checkbox"
      focusable={!isDisabled()}
      focusVisibleStyle={focusRingStyle()}
      disabled={isDisabled()}
      checked={isChecked()}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      accessibilityState={{ checked: isChecked(), disabled: isDisabled() }}
      onPress={toggle}
      class={cn(
        "flex-row items-center gap-2.5",
        isDisabled() && "opacity-50",
        props.class,
        props.className,
      )}
    >
      <View
        class={cn(
          "size-4.5 items-center justify-center rounded border transition-all duration-150 ease-out active:scale-90",
          isChecked()
            ? cn("border-transparent", currentTheme().primaryBg)
            : "border-input bg-background",
        )}
      >
        <If when={isChecked()}>
          <Icon
            name="check"
            size={11}
            strokeWidth={2.8}
            tone="inverted"
            scale={checkScale}
          />
        </If>
      </View>
      <If when={Boolean(props.label)}>
        <Text class="text-sm text-foreground">
          {props.label}
        </Text>
      </If>
    </View>
  );
}
