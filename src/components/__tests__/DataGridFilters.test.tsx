import { expect, test } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { FilteredDataGridExample, fixture_gridRecordings } from "../stories/fixtures";
import "../../../.storybook/preview.css";

test("Escape closes the options and the filter panel without discarding multiple picks", async () => {
  const screen = await render(<FilteredDataGridExample recordings={fixture_gridRecordings} />);
  await screen.getByRole("button", { name: "Filters" }).click();
  const panel = screen.getByRole("dialog", { name: "Filters" });
  const genre = panel.getByRole("combobox", { name: "Genre" });
  await genre.click();
  await screen.getByRole("option", { name: "House 2" }).click();
  await screen.getByRole("option", { name: "Techno 2" }).click();
  await expect.element(panel.getByRole("button", { name: "Remove House" })).toBeVisible();
  await expect.element(panel.getByRole("button", { name: "Remove Techno" })).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(genre).toHaveAttribute("aria-expanded", "false");
  await expect.poll(() => document.querySelector('[data-slot="combobox-content"]')).toBeNull();
  await expect.element(genre).toHaveFocus();
  await expect.element(panel).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(panel).not.toBeInTheDocument();
  const filters = screen.getByRole("button", { name: "Filters 1 active" });
  await expect.element(filters).toHaveFocus();
  await expect.element(screen.getByRole("list", { name: "Active filters" })).toHaveTextContent("Genre: House, Techno");
  await expect.element(screen.getByRole("row", { name: /Bloom/ })).not.toBeInTheDocument();

  await filters.click();
  genre.element().focus();
  await userEvent.keyboard("{Backspace}");
  await expect.element(panel.getByRole("button", { name: "Remove Techno" })).not.toBeInTheDocument();
  await expect.element(panel.getByRole("button", { name: "Remove House" })).toBeVisible();
});

test("Escape after choosing a single value dismisses the panel and keeps that value", async () => {
  const screen = await render(<FilteredDataGridExample recordings={fixture_gridRecordings} />);
  await screen.getByRole("button", { name: "Filters" }).click();
  const panel = screen.getByRole("dialog", { name: "Filters" });
  const room = panel.getByRole("combobox", { name: "Recorded in" });
  await room.click();
  await screen.getByRole("option", { name: /^Studio B / }).click();
  await expect.element(room).toHaveAttribute("aria-expanded", "false");
  await expect.poll(() => document.querySelector('[data-slot="combobox-content"]')).toBeNull();
  await expect.element(room).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.element(panel).not.toBeInTheDocument();
  await expect.element(screen.getByRole("list", { name: "Active filters" })).toHaveTextContent("Recorded in: Studio B");
});
