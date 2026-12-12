import type { ReactElement } from "react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "../Item";
import "../../../.storybook/preview.css";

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
