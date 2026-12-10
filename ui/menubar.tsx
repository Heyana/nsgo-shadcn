import { Text, View } from "nsgo";
import { cn } from "../lib/utils";
import { DropdownMenu, type DropdownMenuItemSpec } from "./dropdown-menu";

export interface MenubarMenuSpec {
  id: string;
  label: string;
  items: readonly DropdownMenuItemSpec[];
}

export interface MenubarProps {
  menus: readonly MenubarMenuSpec[];
  class?: string;
  testID?: string;
}

export function Menubar(props: MenubarProps) {
  return (
    <View
      testID={props.testID}
      class={cn(
        "flex-row items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950",
        props.class,
      )}
    >
      <Each of={props.menus} key={(m) => m.id}>
        {(m) => (
          <DropdownMenu
            testID={props.testID ? `${props.testID}-${m().id}` : undefined}
            label={m().label}
            items={m().items}
            trigger={
              <View class="rounded-md px-2.5 py-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800">
                <Text class="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  {m().label}
                </Text>
              </View>
            }
          />
        )}
      </Each>
    </View>
  );
}
