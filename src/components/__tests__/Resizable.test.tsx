import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { commands, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Resizable, ResizableHandle, ResizablePanel } from "../resizable/Resizable";
import { ScrollArea } from "../ScrollArea";
import "../../../.storybook/preview.css";

test("resize handle matches regular borders at rest and highlights to muted foreground on hover", async () => {
  const screen = await render(
    <div data-testid="Resizable--frame" className="h-48 w-72 border border-border">
      <span data-testid="Resizable--muted" className="text-muted-foreground" />
      <Resizable orientation="horizontal">
        <ResizablePanel>Primary</ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize panels" />
        <ResizablePanel>Secondary</ResizablePanel>
      </Resizable>
    </div>,
  );
  const frame = screen.getByTestId("Resizable--frame").element();
  const muted = screen.getByTestId("Resizable--muted").element();
  const separator = screen.getByRole("separator", { name: "Resize panels" });
  const rail = separator.element();
  const grip = rail.querySelector("[data-slot=resizable-handle-grip]")!;
  const borderColor = getComputedStyle(frame).borderTopColor;
  const mutedColor = getComputedStyle(muted).color;
  expect(borderColor).not.toBe(mutedColor);

  const restGripBg = getComputedStyle(grip).backgroundColor;
  expect(getComputedStyle(rail, "::before").backgroundColor).toBe(borderColor);
  expect(getComputedStyle(grip).borderTopColor).toBe(borderColor);

  await userEvent.hover(separator);
  await expect.poll(() => getComputedStyle(rail, "::before").backgroundColor).toBe(mutedColor);
  await expect.poll(() => getComputedStyle(grip).borderTopColor).toBe(mutedColor);
  // The grip stays opaque on hover so the rail line behind it never bleeds through.
  await expect.poll(() => getComputedStyle(grip).backgroundColor).not.toBe(restGripBg);
  expect(getComputedStyle(grip).backgroundColor).not.toMatch(/rgba\(|\/\s*0?\.\d+\)/);
});

test("keyboard focus paints a continuous line through the resize grip", async () => {
  const screen = await render(
    <div className="h-48 w-72">
      <Resizable orientation="vertical">
        <ResizablePanel>Primary</ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize panels" />
        <ResizablePanel>Secondary</ResizablePanel>
      </Resizable>
    </div>,
  );
  const separator = screen.getByRole("separator", { name: "Resize panels" });
  await userEvent.tab();
  await expect.element(separator).toHaveFocus();
  const rail = separator.element();
  expect(rail.matches(":focus-visible")).toBe(true);
  const grip = rail.querySelector("[data-slot=resizable-handle-grip]")!;
  const focusColor = (): string => getComputedStyle(rail, "::before").backgroundColor;
  await expect.poll(() => getComputedStyle(grip).backgroundColor).toBe(focusColor());
  await expect.poll(() => getComputedStyle(grip).borderTopColor).not.toBe(focusColor());
  expect(getComputedStyle(grip).boxShadow).not.toBe("none");
});

test("resizable panels stay stationary while an explicit nested ScrollArea can scroll", async () => {
  const screen = await render(
    <div className="h-48 w-96">
      <Resizable>
        <ResizablePanel aria-label="Stationary panel">
          <div className="h-96">Long panel content</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel aria-label="Scrolling body panel">
          <ScrollArea className="h-full">
            <div className="h-96">Scrollable panel content</div>
          </ScrollArea>
        </ResizablePanel>
      </Resizable>
    </div>,
  );
  const surface = screen.getByText("Long panel content").element().parentElement;
  await commands.nativeWheel('[aria-label="Stationary panel"]', 60);
  await new Promise(requestAnimationFrame);
  await new Promise(requestAnimationFrame);
  expect(surface?.scrollTop).toBe(0);
  await commands.nativeWheel('[aria-label="Scrolling body panel"]', 60);
  const viewport = screen.getByText("Scrollable panel content").element().closest('[data-slot="scroll-area-viewport"]');
  await expect.poll(() => viewport?.scrollTop).toBeGreaterThan(0);
});

test("sticky content in a panel follows the area scrolling around the group", async () => {
  const screen = await render(
    <div data-testid="Resizable--page" style={{ height: 200, width: 400, overflow: "auto" }}>
      <Resizable style={{ height: 1000 }}>
        <ResizablePanel>
          <div style={{ position: "sticky", top: 0 }}>Panel tools</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>Content</ResizablePanel>
      </Resizable>
    </div>,
  );
  const scroller = screen.getByTestId("Resizable--page").element();
  scroller.scrollTop = 300;
  const top = (): number =>
    screen.getByText("Panel tools").element().getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  await expect.poll(top).toBe(0);
});
