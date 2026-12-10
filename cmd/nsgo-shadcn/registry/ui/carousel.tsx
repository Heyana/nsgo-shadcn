import { context, LayoutAnimation, signal, View } from "nsgo";
import type { JSX } from "nsgo";
import { Icon } from "../lib/icons";
import { useRovingKeyboard } from "../lib/motion";
import { cn, resolve, type MaybeAccessor } from "../lib/utils";
import { currentTheme, focusRingStyle } from "../theme/tokens";

export interface CarouselSlide {
  id: string;
  render: () => JSX.Element;
}

interface CarouselCtxValue {
  index: () => number;
  count: () => number;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (idx: number) => void;
  canScrollPrev: () => boolean;
  canScrollNext: () => boolean;
}

const CarouselCtx = context<CarouselCtxValue>({
  index: () => 0,
  count: () => 0,
  scrollPrev: () => {},
  scrollNext: () => {},
  scrollTo: () => {},
  canScrollPrev: () => false,
  canScrollNext: () => false,
});

export function useCarousel() {
  return CarouselCtx();
}

export interface CarouselProps {
  slides?: readonly CarouselSlide[];
  count?: number;
  value?: MaybeAccessor<number>;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  loop?: boolean;
  class?: string;
  className?: string;
  testID?: string;
  children?: JSX.Element;
}

export function Carousel(props: CarouselProps) {
  const internal = signal(props.defaultValue ?? 0);
  const focused = signal(false);
  const loop = props.loop ?? true;
  const total = () => props.slides?.length ?? props.count ?? 0;
  const index = () =>
    props.value !== undefined ? resolve(props.value) : internal();

  const scrollTo = (next: number) => {
    const n = total();
    if (n === 0) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
    const resolved = loop
      ? ((next % n) + n) % n
      : Math.max(0, Math.min(n - 1, next));
    if (props.value === undefined) internal.set(resolved);
    props.onValueChange?.(resolved);
  };

  useRovingKeyboard({
    active: focused,
    count: total,
    index,
    setIndex: scrollTo,
    orientation: "horizontal",
  });

  const ctxValue: CarouselCtxValue = {
    index,
    count: total,
    scrollPrev: () => scrollTo(index() - 1),
    scrollNext: () => scrollTo(index() + 1),
    scrollTo,
    canScrollPrev: () => total() > 1 && (loop || index() > 0),
    canScrollNext: () => total() > 1 && (loop || index() < total() - 1),
  };

  if (props.slides === undefined) {
    return (
      <CarouselCtx.Provider value={ctxValue}>
        <View
          testID={props.testID}
          role="region"
          onFocus={() => focused.set(true)}
          onBlur={() => focused.set(false)}
          class={cn("relative w-full gap-3", props.class, props.className)}
        >
          {props.children}
        </View>
      </CarouselCtx.Provider>
    );
  }

  const currentSlide = () => props.slides?.[index()];

  return (
    <CarouselCtx.Provider value={ctxValue}>
      <View
        testID={props.testID}
        role="region"
        onFocus={() => focused.set(true)}
        onBlur={() => focused.set(false)}
        class={cn("w-full gap-3", props.class, props.className)}
      >
        <View class="flex-row items-center gap-2">
          <View
            testID={props.testID ? `${props.testID}-prev` : undefined}
            role="button"
            focusable
            focusVisibleStyle={focusRingStyle()}
            accessibilityLabel="Previous slide"
            onPress={() => scrollTo(index() - 1)}
            class="size-8 items-center justify-center rounded-full border border-border bg-background hover:bg-muted active:scale-95"
          >
            <Icon name="chevron-left" size={14} />
          </View>

          <View class="flex-1 overflow-hidden rounded-xl border border-border bg-background p-4">
            <If when={Boolean(currentSlide())}>
              {currentSlide()?.render()}
            </If>
          </View>

          <View
            testID={props.testID ? `${props.testID}-next` : undefined}
            role="button"
            focusable
            focusVisibleStyle={focusRingStyle()}
            accessibilityLabel="Next slide"
            onPress={() => scrollTo(index() + 1)}
            class="size-8 items-center justify-center rounded-full border border-border bg-background hover:bg-muted active:scale-95"
          >
            <Icon name="chevron-right" size={14} />
          </View>
        </View>

        <View class="flex-row items-center justify-center gap-1.5">
          <Each of={props.slides} key={(s) => s.id}>
            {(s, idx) => (
              <View
                role="button"
                focusable
                focusVisibleStyle={focusRingStyle()}
                accessibilityLabel={`Go to slide ${idx() + 1}`}
                accessibilityState={{ selected: index() === idx() }}
                onPress={() => scrollTo(idx())}
                class={cn(
                  "h-1.5 rounded-full transition-all duration-200",
                  index() === idx()
                    ? cn("w-5", currentTheme().primaryBg)
                    : "w-1.5 bg-muted-foreground/30",
                )}
              />
            )}
          </Each>
        </View>
      </View>
    </CarouselCtx.Provider>
  );
}

export function CarouselContent(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-row gap-3 overflow-hidden", props.class, props.className)}>{props.children}</View>;
}

export function CarouselItem(props: { class?: string; className?: string; children?: JSX.Element }) {
  return <View role="group" class={cn("w-full shrink-0", props.class, props.className)}>{props.children}</View>;
}

export function CarouselPrevious(props: { onPress?: () => void; class?: string; className?: string; children?: JSX.Element }) {
  const ctx = CarouselCtx();
  return (
    <View
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityLabel="Previous slide"
      onPress={() => {
        props.onPress?.();
        ctx.scrollPrev();
      }}
      class={cn("size-8 items-center justify-center rounded-full border border-border bg-background hover:bg-muted", props.class, props.className)}
    >
      {props.children ?? <Icon name="chevron-left" size={14} />}
    </View>
  );
}

export function CarouselNext(props: { onPress?: () => void; class?: string; className?: string; children?: JSX.Element }) {
  const ctx = CarouselCtx();
  return (
    <View
      role="button"
      focusable
      focusVisibleStyle={focusRingStyle()}
      accessibilityLabel="Next slide"
      onPress={() => {
        props.onPress?.();
        ctx.scrollNext();
      }}
      class={cn("size-8 items-center justify-center rounded-full border border-border bg-background hover:bg-muted", props.class, props.className)}
    >
      {props.children ?? <Icon name="chevron-right" size={14} />}
    </View>
  );
}
