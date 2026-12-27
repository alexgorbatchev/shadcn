import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { assert, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { DirectionProvider } from "../../DirectionProvider";
import { Input } from "../../Input";
import { Carousel, CarouselContent, CarouselItem, CarouselNext } from "../Carousel";
import type { CarouselApi, CarouselProps } from "../types";
import "../../../../.storybook/preview.css";

function EditableCarousel({ orientation }: Pick<CarouselProps, "orientation">): ReactElement {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(1);
  useEffect(() => {
    if (!api) return;
    const update = (): void => setSelected(api.selectedScrollSnap() + 1);
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);
  return (
    <div className="p-12">
      <Carousel aria-label="Featured projects" className="w-64" orientation={orientation} setApi={setApi}>
        <CarouselContent className="h-48">
          {[1, 2, 3].map((index) => (
            <CarouselItem key={index} aria-label={`Project ${index}`}>
              <div className="flex h-full flex-col items-center justify-center gap-control-gap border p-panel">
                <span>Project {index}</span>
                <Input aria-label={`Project ${index} caption`} defaultValue="Caption" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext />
      </Carousel>
      <output aria-label="Current slide">{selected} of 3</output>
    </div>
  );
}

test.for([
  ["horizontal", "ltr"],
  ["horizontal", "rtl"],
  ["vertical", "ltr"],
  ["vertical", "rtl"],
] as const)("captions stay visible while tabbing and editing in a %s %s carousel", async ([orientation, direction]) => {
  await page.viewport(390, 740);
  const screen = await render(
    <DirectionProvider direction={direction}>
      <EditableCarousel orientation={orientation} />
    </DirectionProvider>,
  );
  await expect.element(screen.getByRole("button", { name: "Next slide" })).toBeEnabled();
  const carousel = screen.getByRole("region", { name: "Featured projects" }).element();
  assert(carousel instanceof HTMLElement);
  const viewport = carousel.querySelector('[data-slot="carousel-content"]');
  assert(viewport instanceof HTMLElement);
  carousel.focus();

  const checkFocusedSlide = async (index: number): Promise<void> => {
    const slide = screen.getByRole("group", { name: `Project ${index}` });
    const caption = screen.getByRole("textbox", { name: `Project ${index} caption` });
    await expect.element(caption).toHaveFocus();
    await expect.element(screen.getByRole("status", { name: "Current slide" })).toHaveTextContent(`${index} of 3`);
    const frame = viewport.getBoundingClientRect();
    const { x, y, width, height } = caption.element().getBoundingClientRect();
    expect(document.elementFromPoint(x + width / 2, y + height / 2)).toBe(caption.element());
    expect(x).toBeGreaterThan(frame.left);
    expect(x + width).toBeLessThan(frame.right);
    expect(y).toBeGreaterThan(frame.top);
    expect(y + height).toBeLessThan(frame.bottom);
    const heading = slide.getByText(`Project ${index}`).element().getBoundingClientRect();
    expect(heading.top).toBeGreaterThan(frame.top);
    expect(heading.bottom).toBeLessThan(frame.bottom);
    expect(viewport.scrollLeft).toBe(0);
    expect(viewport.scrollTop).toBe(0);
  };

  await userEvent.tab();
  await checkFocusedSlide(1);

  // Embla registers its Tab listener before this one. A slow document handler can delay the native focus event.
  document.addEventListener(
    "keydown",
    () => {
      const deadline = performance.now() + 25;
      while (performance.now() < deadline) {
        // Hold the keydown dispatch past Embla's 10 ms cutoff.
      }
    },
    { once: true },
  );
  await userEvent.tab();
  await checkFocusedSlide(2);
  await userEvent.tab();
  await checkFocusedSlide(3);
  await userEvent.tab({ shift: true });
  await checkFocusedSlide(2);
  await userEvent.keyboard("{End}{Shift>}{Home}{/Shift}K");
  await expect.element(screen.getByRole("textbox", { name: "Project 2 caption" })).toHaveValue("K");
  await checkFocusedSlide(2);
  await userEvent.tab({ shift: true });
  await checkFocusedSlide(1);
  await userEvent.tab();
  await checkFocusedSlide(2);
  await expect.element(screen.getByRole("textbox", { name: "Project 2 caption" })).toHaveValue("K");
});
