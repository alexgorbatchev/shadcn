import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Button } from "../Button";
import { TooltipProvider } from "../Tooltip";
import "../../../.storybook/preview.css";

test("a disabled control's hint leaves space at the viewport edge and wraps when resized", async () => {
  await page.viewport(390, 568);
  const reason = "Close the editor before importing tracks.";
  const screen = await render(
    <TooltipProvider>
      <div className="p-6">
        <Button disabledReason={reason}>Import tracks</Button>
      </div>
    </TooltipProvider>,
  );
  const trigger = screen.getByRole("button", { name: "Import tracks" });
  await userEvent.tab();
  await expect.element(trigger).toHaveFocus();
  await expect.element(trigger).toHaveAccessibleDescription(reason);
  const doc = trigger.element().ownerDocument;
  const getTooltip = () => doc.querySelector('[data-slot="tooltip-content"]');
  await expect.poll(() => getTooltip()?.getBoundingClientRect().left).toBeGreaterThanOrEqual(15.5);
  await doc.fonts.ready;
  const originalHeight = getTooltip()!.getBoundingClientRect().height;
  await page.viewport(280, 568);
  await expect.poll(() => getTooltip()?.getBoundingClientRect().right).toBeLessThanOrEqual(264.5);
  const tooltip = getTooltip()!;
  expect(tooltip.getBoundingClientRect().left).toBeGreaterThanOrEqual(15.5);
  expect(tooltip.getBoundingClientRect().height).toBeGreaterThan(originalHeight);
  expect(tooltip.textContent).toBe(reason);
  await userEvent.keyboard("{Escape}");
  await expect.poll(getTooltip).toBeNull();
});
