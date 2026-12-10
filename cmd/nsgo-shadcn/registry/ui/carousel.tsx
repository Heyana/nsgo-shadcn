import { LayoutAnimation, signal, Text, View } from "nsgo";
import type { JSX } from "nsgo";
import { cn } from "../lib/utils";
import { currentTheme } from "../theme/tokens";

export interface CarouselSlide {
  id: string;
  render: () => JSX.Element;
}

export interface CarouselProps {
  slides: readonly CarouselSlide[];
  class?: string;
  testID?: string;
}

export function Carousel(props: CarouselProps) {
  const index = signal(0);
  const total = props.slides.length;

  const go = (next: number) => {
    if (total === 0) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    index.set((next + total) % total);
  };

  const currentSlide = () => props.slides[index()];

  return (
    <View testID={props.testID} class={cn("w-full gap-3", props.class)}>
      <View class="flex-row items-center gap-2">
        <View
          testID={props.testID ? `${props.testID}-prev` : undefined}
          role="button"
          onPress={() => go(index() - 1)}
          class="size-8 items-center justify-center rounded-full border border-zinc-200 bg-white hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800"
        >
          <Text class="text-xs font-bold text-zinc-700 dark:text-zinc-300">‹</Text>
        </View>

        <View class="flex-1 overflow-hidden rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <If when={Boolean(currentSlide())}>
            {currentSlide()?.render()}
          </If>
        </View>

        <View
          testID={props.testID ? `${props.testID}-next` : undefined}
          role="button"
          onPress={() => go(index() + 1)}
          class="size-8 items-center justify-center rounded-full border border-zinc-200 bg-white hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800"
        >
          <Text class="text-xs font-bold text-zinc-700 dark:text-zinc-300">›</Text>
        </View>
      </View>

      <View class="flex-row items-center justify-center gap-1.5">
        <Each of={props.slides} key={(s) => s.id}>
          {(s, idx) => (
            <View
              onPress={() => go(idx())}
              class={cn(
                "h-1.5 rounded-full transition-all duration-200",
                index() === idx()
                  ? cn("w-5", currentTheme().primaryBg)
                  : "w-1.5 bg-zinc-300 dark:bg-zinc-700",
              )}
            />
          )}
        </Each>
      </View>
    </View>
  );
}

export function CarouselContent(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row gap-3 overflow-hidden", props.class)}>{props.children}</View>;
}

export function CarouselItem(props: { class?: string; children?: JSX.Element }) {
  return <View class={cn("w-full shrink-0", props.class)}>{props.children}</View>;
}

export function CarouselPrevious(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View
      role="button"
      onPress={props.onPress}
      class={cn("size-8 items-center justify-center rounded-full border border-zinc-200 bg-white hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800", props.class)}
    >
      {props.children ?? <Text class="text-sm text-zinc-700 dark:text-zinc-200">‹</Text>}
    </View>
  );
}

export function CarouselNext(props: { onPress?: () => void; class?: string; children?: JSX.Element }) {
  return (
    <View
      role="button"
      onPress={props.onPress}
      class={cn("size-8 items-center justify-center rounded-full border border-zinc-200 bg-white hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800", props.class)}
    >
      {props.children ?? <Text class="text-sm text-zinc-700 dark:text-zinc-200">›</Text>}
    </View>
  );
}
