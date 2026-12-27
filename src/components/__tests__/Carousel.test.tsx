import type { ReactElement } from "react";
import type { CarouselApi } from "../carousel/types";
import { useEffect, useState } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { CarouselGalleryExample } from "../stories/helpers";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../carousel/Carousel";
import { DirectionProvider } from "../DirectionProvider";
import { DensityProvider } from "../DensityProvider";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

function ReducedMotionCarousel(): ReactElement {
  const [api, setApi] = useState<CarouselApi>();
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState(1);
  useEffect(() => {
    if (!api) return;
    const update = (): void => {
      setCount(api.scrollSnapList().length);
      setSelected(api.selectedScrollSnap() + 1);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);
  return (
    <div className="p-12">
      <Carousel
        aria-label="Grouped projects"
        className="w-64"
        setApi={setApi}
        opts={{
          align: "start",
          duration: 30,
          breakpoints: { "(prefers-reduced-motion: reduce)": { slidesToScroll: 2 } },
        }}
      >
        <CarouselContent>
          {Array.from({ length: 5 }, (_, index) => (
            <CarouselItem key={index} aria-label={`Project ${index + 1}`}>
              <div className="flex min-h-40 items-center justify-center border border-border">Project {index + 1}</div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <output aria-label="Grouped selection">
        {selected} of {count}
      </output>
    </div>
  );
}

test.each(["ltr", "rtl"] as const)("reduced motion preserves native slide grouping in %s", async (direction) => {
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density="compact">
        <DirectionProvider direction={direction}>
          <ReducedMotionCarousel />
        </DirectionProvider>
      </DensityProvider>
    </ThemeProvider>,
  );
  expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  const status = screen.getByRole("status", { name: "Grouped selection" });
  await expect.element(status).toHaveTextContent("1 of 3");
  await screen.getByRole("button", { name: "Next slide" }).click();
  await expect.element(status).toHaveTextContent("2 of 3");
  const viewport = screen
    .getByRole("region", { name: "Grouped projects" })
    .element()
    .querySelector('[data-slot="carousel-content"]');
  expect(viewport).not.toBeNull();
  await expect
    .poll(() =>
      Math.abs(
        screen.getByRole("group", { name: "Project 3" }).element().firstElementChild!.getBoundingClientRect().left -
          viewport!.getBoundingClientRect().left,
      ),
    )
    .toBeLessThan(1);
  await screen.getByRole("button", { name: "Next slide" }).click();
  await expect.element(status).toHaveTextContent("3 of 3");
  await expect.element(screen.getByRole("button", { name: "Next slide" })).toBeDisabled();
});

test.each(["compact", "comfortable", "touch"] as const)(
  "arrows clear the slides and take a 44px press area at %s density",
  async (density) => {
    const slides = (
      <CarouselContent>
        <CarouselItem>
          <div className="h-40" />
        </CarouselItem>
        <CarouselItem />
      </CarouselContent>
    );
    const screen = await render(
      <ThemeProvider forcedTheme="dark">
        <DensityProvider density={density}>
          <div className="p-12">
            <Carousel aria-label="Row" className="w-64">
              {slides}
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </DensityProvider>
      </ThemeProvider>,
    );
    const row = screen.getByRole("region", { name: "Row" }).element().getBoundingClientRect();
    const previous = screen.getByRole("button", { name: "Previous slide" }).element().getBoundingClientRect();
    const next = screen.getByRole("button", { name: "Next slide" });
    const nextBounds = next.element().getBoundingClientRect();
    expect(previous.right).toBeLessThan(row.left);
    expect(previous.left).toBeGreaterThanOrEqual(row.left - 48);
    expect(nextBounds.left).toBeGreaterThan(row.right);
    expect(nextBounds.width).toBe(nextBounds.height);
    await expect.element(next).toBeEnabled();
    const middle = nextBounds.left + nextBounds.width / 2;
    expect(document.elementFromPoint(middle, nextBounds.top + nextBounds.height / 2 - 21)).toBe(next.element());
  },
);

test.each(["ltr", "rtl"] as const)("responsive gallery resizes native slides in %s", async (direction) => {
  await page.viewport(500, 800);
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density="compact">
        <DirectionProvider direction={direction}>
          <CarouselGalleryExample hasResponsiveSizes opts={{ duration: 0 }} />
        </DirectionProvider>
      </DensityProvider>
    </ThemeProvider>,
  );
  const first = screen.getByRole("group", { name: "1 of 5" }).element();
  const track = first.parentElement!;
  await expect.poll(() => first.getBoundingClientRect().width / track.getBoundingClientRect().width).toBeCloseTo(0.5);
  await page.viewport(1200, 800);
  await expect.poll(() => first.getBoundingClientRect().width / track.getBoundingClientRect().width).toBeCloseTo(1 / 3);
  await screen.getByRole("button", { name: "Next slide" }).click();
  await expect.element(screen.getByRole("status", { name: "Gallery snap" })).toHaveTextContent("2");
  await page.viewport(500, 800);
  await expect.poll(() => first.getBoundingClientRect().width / track.getBoundingClientRect().width).toBeCloseTo(0.5);
  await screen.getByRole("button", { name: "Previous slide" }).click();
  await expect.element(screen.getByRole("status", { name: "Gallery snap" })).toHaveTextContent("1");
});
