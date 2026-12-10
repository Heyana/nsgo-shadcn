import { Text, View } from "nsgo";
import { Icon } from "../lib/icons";
import { useSpringValue } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface CheckboxProps {
  checked: MaybeAccessor<boolean>;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: MaybeAccessor<boolean>;
  label?: string;
  class?: string;
  testID?: string;
}

export function Checkbox(props: CheckboxProps) {
  const isChecked = () => Boolean(resolve(props.checked));
  const isDisabled = () => Boolean(resolve(props.disabled));
  const checkScale = useSpringValue(() => (isChecked() ? 1 : 0.4), {
    stiffness: 480,
    damping: 24,
    mass: 0.7,
  });

  const toggle = () => {
    if (!isDisabled()) props.onCheckedChange?.(!isChecked());
  };

  return (
    <View
      testID={props.testID}
      role="checkbox"
      checked={isChecked()}
      onPress={toggle}
      class={cn(
        "flex-row items-center gap-2.5",
        isDisabled() && "opacity-50",
        props.class,
      )}
    >
      <View
        class={cn(
          "size-4.5 items-center justify-center rounded border transition-all duration-150 ease-out active:scale-90",
          isChecked()
            ? cn("border-transparent", currentTheme().primaryBg)
            : "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950",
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
        <Text class="text-sm text-zinc-900 dark:text-zinc-100">
          {props.label}
        </Text>
      </If>
    </View>
  );
}
