import { useAnalytics } from "../../hooks/useAnalytics.js";
import type { ComponentProps, KeyboardEvent, ReactElement } from "react";
import type { CarouselApi, CarouselProps } from "./types.js";
import { useCallback, useEffect, useEffectEvent, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useDirection } from "@base-ui/react/direction-provider";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "lucide-react";
import { CarouselContext } from "./CarouselContext.js";
import { useCarousel } from "./hooks/useCarousel.js";
import { cn } from "../../utils/cn.js";
import { Button } from "../Button.js";

function revealClippedFocus(api: NonNullable<CarouselApi>, { target }: FocusEvent): boolean {
  if (!(target instanceof Element) || !target.matches(":focus-visible")) return true;

  const { axis, slideRegistry } = api.internalEngine();
  const viewport = api.rootNode().getBoundingClientRect();
  const field = target.getBoundingClientRect();
  const visible =
    axis.scroll === "x"
      ? field.left >= viewport.left && field.right <= viewport.right
      : field.top >= viewport.top && field.bottom <= viewport.bottom;
  if (visible) return true;

  const slide = api.slideNodes().findIndex((node) => node.contains(target));
  const snap = slideRegistry.findIndex((group) => group.includes(slide));
  if (snap === -1 || snap === api.selectedScrollSnap()) return true;

  // The default Embla handler only runs within 10 ms of Tab. Reveal clipped keyboard focus even after that window.
  api.emit("slideFocusStart");
  api.scrollTo(snap, true);
  api.emit("slideFocus");
  return false;
}

function Carousel({
  analytics,
  density,
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  onKeyDown,
  ...props
}: CarouselProps): ReactElement {
  const track = useAnalytics("Carousel", analytics);
  const reportNavigation = useEffectEvent(() => track({ name: "ui.navigate" }));
  const inheritedDirection = useDirection();
  const direction = opts?.direction ?? inheritedDirection;
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      direction,
      axis: orientation === "horizontal" ? "x" : "y",
      watchFocus: opts?.watchFocus ?? revealClippedFocus,
      breakpoints: {
        ...opts?.breakpoints,
        "(prefers-reduced-motion: reduce)": {
          ...opts?.breakpoints?.["(prefers-reduced-motion: reduce)"],
          duration: 0,
        },
      },
    },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const scrollPrev = useCallback(() => {
    if (api?.canScrollPrev()) {
      api.scrollPrev();
      track({ name: "ui.navigate" });
    }
  }, [api, track]);
  const scrollNext = useCallback(() => {
    if (api?.canScrollNext()) {
      api.scrollNext();
      track({ name: "ui.navigate" });
    }
  }, [api, track]);
  useEffect(() => {
    if (!api) return;
    let dragStart: number | undefined;
    const pointerDown = (): void => {
      dragStart = api.selectedScrollSnap();
    };
    const settle = (): void => {
      if (dragStart !== undefined && dragStart !== api.selectedScrollSnap()) reportNavigation();
      dragStart = undefined;
    };
    api.on("pointerDown", pointerDown);
    api.on("settle", settle);
    const update = (): void => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };
    update();
    api.on("reInit", update);
    api.on("select", update);
    return () => {
      api.off("pointerDown", pointerDown);
      api.off("settle", settle);
      api.off("reInit", update);
      api.off("select", update);
    };
  }, [api]);
  useEffect(() => {
    if (api) setApi?.(api);
  }, [api, setApi]);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.target !== event.currentTarget) return;
    const previousKey = orientation === "vertical" ? "ArrowUp" : direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    if (event.key === previousKey) {
      event.preventDefault();
      scrollPrev();
    }
    if (event.key === nextKey) {
      event.preventDefault();
      scrollNext();
    }
  };
  return (
    <CarouselContext.Provider
      value={{ carouselRef, api, orientation, direction, scrollPrev, scrollNext, canScrollPrev, canScrollNext }}
    >
      <div
        data-slot="carousel"
        data-density={density}
        dir={direction}
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        // Slides fill the carousel and would paint over an edge inside it.
        className={cn("relative focus-visible:outline-offset-0", className)}
        {...props}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: ComponentProps<"div">): ReactElement {
  const { carouselRef, orientation } = useCarousel();
  return (
    // Embla moves the track on Tab. A scrollable clip would also scroll to the newly focused descendant.
    <div ref={carouselRef} data-slot="carousel-content" className="flow-root overflow-clip">
      <div
        className={cn(
          "flex",
          orientation === "horizontal"
            ? "-ms-panel touch-pan-y touch-pinch-zoom"
            : "-mt-panel flex-col touch-pan-x touch-pinch-zoom",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function CarouselItem({ className, ...props }: ComponentProps<"div">): ReactElement {
  const { orientation } = useCarousel();
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-h-0 min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-panel" : "pt-panel",
        className,
      )}
      {...props}
    />
  );
}

/**
 * A row below the slides for `CarouselPrevious` and `CarouselNext`, which otherwise sit outside the carousel's edges.
 * Use it where the container clips what lies outside the carousel, such as a full-width carousel in a Card.
 */
function CarouselControls({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="carousel-controls"
      // The gap keeps the 44px press areas of the two arrows apart.
      className={cn("mt-panel-sm flex items-center justify-center gap-6", className)}
      {...props}
    />
  );
}

const controlsPlacementClasses =
  "in-data-[slot=carousel-controls]:relative in-data-[slot=carousel-controls]:inset-auto in-data-[slot=carousel-controls]:m-0 in-data-[slot=carousel-controls]:translate-x-0";

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon-sm",
  disabled,
  onClick,
  children,
  hitArea = "large",
  ...props
}: ComponentProps<typeof Button>): ReactElement {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      hitArea={hitArea}
      className={(state) =>
        cn(
          "absolute touch-manipulation",
          orientation === "horizontal"
            ? "inset-y-0 end-full me-3 my-auto"
            : "bottom-full left-1/2 mb-3 -translate-x-1/2",
          controlsPlacementClasses,
          typeof className === "function" ? className(state) : className,
        )
      }
      disabled={disabled || !canScrollPrev}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) scrollPrev();
      }}
      {...props}
    >
      {children ?? (
        <>
          {orientation === "horizontal" ? <ChevronLeftIcon className="rtl:rotate-180" /> : <ChevronUpIcon />}
          <span className="sr-only">Previous slide</span>
        </>
      )}
    </Button>
  );
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  disabled,
  onClick,
  children,
  hitArea = "large",
  ...props
}: ComponentProps<typeof Button>): ReactElement {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      hitArea={hitArea}
      className={(state) =>
        cn(
          "absolute touch-manipulation",
          orientation === "horizontal"
            ? "inset-y-0 start-full ms-3 my-auto"
            : "top-full left-1/2 mt-3 -translate-x-1/2",
          controlsPlacementClasses,
          typeof className === "function" ? className(state) : className,
        )
      }
      disabled={disabled || !canScrollNext}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) scrollNext();
      }}
      {...props}
    >
      {children ?? (
        <>
          {orientation === "horizontal" ? <ChevronRightIcon className="rtl:rotate-180" /> : <ChevronDownIcon />}
          <span className="sr-only">Next slide</span>
        </>
      )}
    </Button>
  );
}

export { Carousel, CarouselContent, CarouselItem, CarouselControls, CarouselPrevious, CarouselNext };
