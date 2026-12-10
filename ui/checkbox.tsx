import { Text, View } from "nsgo";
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
          <Text class={cn("text-[11px] font-bold", currentTheme().primaryText)}>
            ✓
          </Text>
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
