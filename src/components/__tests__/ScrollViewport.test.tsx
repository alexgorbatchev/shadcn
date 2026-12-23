import type { ReactElement } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { ScrollArea } from "../ScrollArea";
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
