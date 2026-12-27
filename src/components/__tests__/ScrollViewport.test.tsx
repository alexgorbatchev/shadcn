import type { ReactElement } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { ScrollArea, ScrollAreaContent, ScrollBar } from "../ScrollArea";
import { useScrollViewport } from "../../hooks/useScrollViewport";
import "../../../.storybook/preview.css";

function ToEnd({ label }: { label: string }): ReactElement {
  const viewport = useScrollViewport();
  return (
    <button type="button" disabled={viewport === null} onClick={() => viewport?.scrollTo({ top: 9999 })}>
      {label}
    </button>
  );
}

test("a component scrolls the nearest scroll area it is rendered in, and has none outside one", async () => {
  const screen = await render(
    <>
      <ToEnd label="Outside" />
      <ScrollArea data-testid="ScrollArea--outer" className="h-40">
        <ToEnd label="Outer" />
        <ScrollArea data-testid="ScrollArea--inner" className="h-20">
          <ToEnd label="Inner" />
          <div style={{ height: 500 }} />
        </ScrollArea>
        <div style={{ height: 500 }} />
      </ScrollArea>
    </>,
  );
  const scrollTop = (id: string): number =>
    screen.getByTestId(id).element().querySelector("[data-slot=scroll-area-viewport]")?.scrollTop ?? -1;
  await expect.element(screen.getByRole("button", { name: "Outside" })).toBeDisabled();
  await screen.getByRole("button", { name: "Inner" }).click();
  await expect.poll(() => scrollTop("ScrollArea--inner")).toBeGreaterThan(0);
  expect(scrollTop("ScrollArea--outer")).toBe(0);
  await screen.getByRole("button", { name: "Outer" }).click();
  await expect.poll(() => scrollTop("ScrollArea--outer")).toBeGreaterThan(0);
});

test("resizing horizontal content updates the thumb before the first scroll", async () => {
  const screen = await render(
    <ScrollArea
      data-testid="tracks"
      style={{ width: 200, height: 80 }}
      scrollbars={<ScrollBar orientation="horizontal" />}
    >
      <ScrollAreaContent>
        <div style={{ width: 400, height: 32 }}>Tracks</div>
      </ScrollAreaContent>
    </ScrollArea>,
  );
  const area = screen.getByTestId("tracks").element();
  const thumbWidth = (): number =>
    area.querySelector("[data-slot=scroll-area-thumb]")?.getBoundingClientRect().width ?? 0;
  await expect.poll(thumbWidth).toBeGreaterThan(0);
  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);
  const initial = thumbWidth();
  // Resize the child without rendering the parent again, as when an image finishes loading.
  screen.getByText("Tracks").element().style.width = "800px";
  await expect.poll(() => thumbWidth() / initial).toBeCloseTo(0.5, 2);
  expect(area.querySelector("[data-slot=scroll-area-viewport]")?.scrollLeft).toBe(0);
});
