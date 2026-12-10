import { View } from "nsgo";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface SwitchProps {
  checked: MaybeAccessor<boolean>;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: MaybeAccessor<boolean>;
  class?: string;
  testID?: string;
  accessibilityLabel?: string;
}

export function Switch(props: SwitchProps) {
  const isOn = () => Boolean(resolve(props.checked));
  const isDisabled = () => Boolean(resolve(props.disabled));

  return (
    <View
      testID={props.testID}
      role="switch"
      checked={isOn()}
      accessibilityLabel={props.accessibilityLabel}
      onPress={() => {
        if (!isDisabled()) props.onCheckedChange?.(!isOn());
      }}
      class={cn(
        "h-5 w-9 justify-center rounded-full p-0.5 transition-colors duration-200 ease-out",
        isOn() ? currentTheme().primaryBg : "bg-zinc-200 dark:bg-zinc-800",
        isDisabled() && "opacity-50",
        props.class,
      )}
    >
      <View
        class="size-4 rounded-full bg-white shadow-xs transition-transform duration-200 ease-out dark:bg-zinc-950"
        classList={{
          "translate-x-4": isOn(),
          "translate-x-0": !isOn(),
        }}
      />
    </View>
  );
}
