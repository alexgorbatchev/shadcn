import { afterEach, expect, test } from "vitest";
import { userEvent } from "vitest/browser";
import { cleanup, render } from "vitest-browser-react";
import { Input } from "../Input";
import { LoadState } from "../LoadState";

afterEach(cleanup);

test("keeps what the reader typed when a refresh fails and when it recovers", async () => {
  const renderNotes = (error: Error | null) => (
    <LoadState state={{ data: "notes", error }} label="notes">
      {() => <Input aria-label="Notes" />}
    </LoadState>
  );
  const screen = await render(renderNotes(null));
  const input = screen.getByRole("textbox", { name: "Notes" });
  await userEvent.type(input, "Unsaved");

  await screen.rerender(renderNotes(new Error("offline")));
  await expect.element(screen.getByRole("alert")).toHaveTextContent("Could not refresh notes");
  await expect.element(input).toHaveValue("Unsaved");
  await expect.element(input).toHaveFocus();

  await screen.rerender(renderNotes(null));
  expect(screen.getByRole("alert").elements()).toEqual([]);
  await expect.element(input).toHaveValue("Unsaved");
  await expect.element(input).toHaveFocus();
});
