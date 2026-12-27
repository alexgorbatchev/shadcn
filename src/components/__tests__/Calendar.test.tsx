import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Calendar } from "../calendar/Calendar";
import { DateInputPickerExample } from "../stories/helpers";
import { DirectionProvider } from "../DirectionProvider";
import { DensityProvider } from "../DensityProvider";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

test.each(["ltr", "rtl"] as const)("date input opens and selects through native keyboard in %s", async (direction) => {
  const screen = await render(
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density="compact">
        <DirectionProvider direction={direction}>
          <DateInputPickerExample dir={direction} defaultMonth={new Date(2026, 9)} today={new Date(2026, 9, 8)} />
        </DirectionProvider>
      </DensityProvider>
    </ThemeProvider>,
  );
  const input = screen.getByRole("textbox", { name: "Subscription date" });
  await input.fill("October 9, 2026");
  await input.click();
  await userEvent.keyboard("{ArrowDown}");
  const dialog = screen.getByRole("dialog", { name: "Choose an appointment date" });
  await expect.element(dialog).toBeVisible();
  await expect.element(dialog).toHaveAttribute("dir", direction);
  await expect.element(dialog.getByRole("button", { name: "Friday, October 9th, 2026, selected" })).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(dialog.getByRole("button", { name: "Friday, October 16th, 2026" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(input).toHaveValue("October 16, 2026");
  await expect.element(input).toHaveFocus();
  await input.fill("");
  await expect.element(screen.getByRole("status", { name: "Selected appointment" })).toHaveTextContent("No date");
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(dialog).toBeVisible();
  await expect.element(dialog.getByRole("button", { name: "Today, Thursday, October 8th, 2026" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(input).toHaveFocus();
});

test("touch density gives every day a 44px cell with its number under the weekday, inside a phone", async () => {
  const screen = await render(
    <DensityProvider density="touch">
      <Calendar mode="single" defaultMonth={new Date(2026, 9)} today={new Date(2026, 9, 8)} />
    </DensityProvider>,
  );
  const day = screen.getByRole("button", { name: "Friday, October 9th, 2026" }).element();
  const bounds = day.getBoundingClientRect();
  const cell = day.closest("td")!.getBoundingClientRect();
  expect([bounds.left, bounds.width, bounds.height]).toEqual([cell.left, 44, 44]);
  expect(cell.width).toBe(44);
  // The weekday row is hidden from assistive technology, so it has no role to query.
  const weekday = day.closest("table")!.querySelectorAll("th")[5]!.getBoundingClientRect();
  expect(weekday.left + weekday.width / 2).toBeCloseTo(bounds.left + bounds.width / 2, 0);
  const calendar = day.closest("[data-slot=calendar]")!.getBoundingClientRect();
  expect(calendar.width).toBeLessThanOrEqual(358);
});

test("today is marked without the fill that days in a range share", async () => {
  const screen = await render(
    <DensityProvider density="comfortable">
      <Calendar
        mode="range"
        defaultMonth={new Date(2026, 9)}
        today={new Date(2026, 9, 8)}
        selected={{ from: new Date(2026, 9, 9), to: new Date(2026, 9, 12) }}
      />
    </DensityProvider>,
  );
  const fillOf = (name: RegExp): string => {
    const cell = screen.getByRole("button", { name }).element().closest("td")!;
    return getComputedStyle(cell).backgroundColor;
  };
  const plain = fillOf(/October 7th/);
  expect(fillOf(/October 8th/)).toBe(plain);
  expect(fillOf(/October 10th/)).not.toBe(plain);
  const colorOf = (name: RegExp): string => getComputedStyle(screen.getByRole("button", { name }).element()).color;
  expect(colorOf(/October 8th/)).not.toBe(colorOf(/October 7th/));
});
