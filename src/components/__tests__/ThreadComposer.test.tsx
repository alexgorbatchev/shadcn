import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { DensityProvider } from "../DensityProvider";
import { Thread } from "../assistant-ui/native/Thread";
import { NativeRuntimeFixture } from "../stories/assistant-ui/native/helpers";
import "../../../.storybook/preview.css";

test("an empty narrow composer fits the wrapped prompt and still scrolls a long draft", async () => {
  await page.viewport(320, 650);
  const screen = await render(
    <DensityProvider density="touch">
      <div style={{ width: 218 }}>
        <NativeRuntimeFixture initialMessages={[{ role: "assistant", content: "Ready." }]}>
          <Thread />
        </NativeRuntimeFixture>
      </div>
    </DensityProvider>,
  );
  const input = screen.getByRole("textbox", { name: "Message input" });
  await expect.element(input).toBeVisible();
  await document.fonts.ready;
  const field = input.element();
  const lineHeight = parseFloat(getComputedStyle(field).lineHeight);
  expect(field.clientHeight).toBeGreaterThanOrEqual(2 * lineHeight);
  expect(field.scrollHeight).toBe(field.clientHeight);
  await input.fill("Long draft. ".repeat(80));
  await expect.poll(() => field.scrollHeight).toBeGreaterThan(field.clientHeight);
  await input.fill("");
  await expect.poll(() => field.scrollHeight - field.clientHeight).toBe(0);
});
