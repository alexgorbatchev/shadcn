import type { ReactElement } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { DensityProvider } from "../DensityProvider";
import { Item, ItemActions, ItemContent, ItemDescription, ItemLink, ItemMedia, ItemTitle } from "../Item";
import "../../../.storybook/preview.css";

function LinkedRow(): ReactElement {
  return (
    <Item variant="outline">
      <ItemMedia>
        <Checkbox aria-label="Select Voice 1" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          <ItemLink href="#voice-1">Voice 1</ItemLink>
        </ItemTitle>
        <ItemDescription>11 h 42 min of speech</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline">Name…</Button>
      </ItemActions>
    </Item>
  );
}

// The element a tap at the centre of a box lands on.
function tapTarget(box: DOMRect): Element | null {
  return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
}

test("an item link makes the whole row its target on a phone while the row's controls keep theirs", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <DensityProvider density="touch">
      <LinkedRow />
    </DensityProvider>,
  );
  const link = screen.getByRole("link", { name: "Voice 1" }).element();
  const row = link.closest("[data-slot=item]");
  const rowBox = row?.getBoundingClientRect();
  const hitArea = getComputedStyle(link, "::after");
  expect(hitArea.position).toBe("absolute");
  expect(rowBox?.height).toBeGreaterThanOrEqual(44);

  const description = screen.getByText("11 h 42 min of speech").element();
  expect(tapTarget(description.getBoundingClientRect())).toBe(link);
  const button = screen.getByRole("button", { name: "Name…" }).element();
  expect(button.contains(tapTarget(button.getBoundingClientRect()))).toBe(true);
  const checkbox = screen.getByRole("checkbox", { name: "Select Voice 1" }).element();
  expect(checkbox.contains(tapTarget(checkbox.getBoundingClientRect()))).toBe(true);
});

function Row(): ReactElement {
  return (
    <Item variant="outline" size="sm">
      <ItemContent>
        <ItemTitle wrap>2026-11-07 04:00</ItemTitle>
        <ItemDescription>From synced audio</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="icon" aria-label="Play" />
        <Button variant="outline">Details</Button>
      </ItemActions>
    </Item>
  );
}

test("a narrow row moves its actions below the content instead of squeezing it", async () => {
  await page.viewport(320, 640);
  const screen = await render(
    <DensityProvider density="touch">
      <div style={{ width: 230 }}>
        <Row />
      </div>
    </DensityProvider>,
  );
  const content = screen.getByText("From synced audio").element().closest("[data-slot=item-content]");
  const actions = screen.getByRole("button", { name: "Details" }).element().closest("[data-slot=item-actions]");
  expect(content?.getBoundingClientRect().width).toBeGreaterThanOrEqual(160);
  expect(actions?.getBoundingClientRect().top).toBeGreaterThanOrEqual(content?.getBoundingClientRect().bottom ?? 0);
});

test("a wide row keeps its actions beside the content", async () => {
  await page.viewport(1280, 800);
  const screen = await render(
    <DensityProvider density="comfortable">
      <div style={{ width: 600 }}>
        <Row />
      </div>
    </DensityProvider>,
  );
  const content = screen.getByText("From synced audio").element().closest("[data-slot=item-content]");
  const actions = screen.getByRole("button", { name: "Details" }).element().closest("[data-slot=item-actions]");
  expect(actions?.getBoundingClientRect().top).toBeLessThan(content?.getBoundingClientRect().bottom ?? 0);
  expect(actions?.getBoundingClientRect().left).toBeGreaterThan(content?.getBoundingClientRect().left ?? 0);
});

// The colour a theme token resolves to, as the browser reports a border colour.
function tokenColour(token: string): string {
  const probe = document.createElement("div");
  probe.style.borderColor = `var(${token})`;
  document.body.append(probe);
  const colour = getComputedStyle(probe).borderTopColor;
  probe.remove();
  return colour;
}

test("an outlined row that opens something has a control's border, while a static one keeps the quiet border", async () => {
  const screen = await render(
    <div>
      <Item variant="outline" data-testid="static">
        <ItemContent>
          <ItemTitle>Static</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" render={<a href="#notes" />}>
        <ItemContent>
          <ItemTitle>Rendered link</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" data-testid="stretched">
        <ItemContent>
          <ItemTitle>
            <ItemLink href="#voice">Stretched link</ItemLink>
          </ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" render={<a href="#open" aria-current="true" />}>
        <ItemContent>
          <ItemTitle>Open link</ItemTitle>
        </ItemContent>
      </Item>
    </div>,
  );
  const border = (element: Element) => getComputedStyle(element).borderTopColor;
  expect(border(screen.getByTestId("static").element())).toBe(tokenColour("--border"));
  expect(border(screen.getByRole("link", { name: "Rendered link" }).element())).toBe(tokenColour("--input"));
  expect(border(screen.getByTestId("stretched").element())).toBe(tokenColour("--input"));
  expect(border(screen.getByRole("link", { name: "Open link" }).element())).toBe(tokenColour("--primary"));
});

test("the icon of a wrapped title is centred on the title's first line", async () => {
  const text = "A long file name that wraps over several lines in a narrow list";
  const screen = await render(
    <div style={{ width: 200 }}>
      <Item>
        <ItemContent>
          <ItemTitle wrap>
            <svg data-testid="icon" className="size-4" viewBox="0 0 1 1" />
            <span>{text}</span>
          </ItemTitle>
        </ItemContent>
      </Item>
    </div>,
  );
  const range = document.createRange();
  range.selectNodeContents(screen.getByText(text).element());
  const lines = [...range.getClientRects()];
  const icon = screen.getByTestId("icon").element().getBoundingClientRect();
  expect(lines.length).toBeGreaterThan(2);
  const first = lines[0];
  if (!first) throw new Error("Expected a wrapped title");
  expect(Math.abs((icon.top + icon.bottom) / 2 - (first.top + first.bottom) / 2)).toBeLessThanOrEqual(1);
});

test("a flush row drops its outer box and uses a left accent bar when current", async () => {
  const screen = await render(
    <div>
      <Item variant="flush" size="xs" render={<a href="#idle" />}>
        <ItemContent>
          <ItemTitle>Idle flush row</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="flush" size="xs" aria-current="true" render={<a href="#active" />}>
        <ItemContent>
          <ItemTitle>Active flush row</ItemTitle>
        </ItemContent>
      </Item>
    </div>,
  );
  const idle = getComputedStyle(screen.getByRole("link", { name: "Idle flush row" }).element());
  const active = getComputedStyle(screen.getByRole("link", { name: "Active flush row" }).element());
  expect(idle.borderTopWidth).toBe("0px");
  expect(idle.borderRightWidth).toBe("0px");
  expect(idle.borderBottomWidth).toBe("0px");
  expect(idle.borderLeftWidth).toBe("3px");
  expect(active.borderTopWidth).toBe("0px");
  expect(active.borderRightWidth).toBe("0px");
  expect(active.borderBottomWidth).toBe("0px");
  expect(active.borderLeftWidth).toBe("3px");
  expect(active.borderLeftColor).toBe(tokenColour("--primary"));
});
