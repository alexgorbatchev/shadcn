import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "../AlertDialog";
import "../../../.storybook/preview.css";

test("a short alert dialog title sits one column gap from its media", async () => {
  await page.viewport(1024, 600);
  const screen = await render(
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader data-testid="header">
          <AlertDialogMedia data-testid="media" />
          <AlertDialogTitle>Delete?</AlertDialogTitle>
          <AlertDialogDescription>Gone.</AlertDialogDescription>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>,
  );
  const gap = Number.parseFloat(getComputedStyle(screen.getByTestId("header").element()).columnGap);
  const media = screen.getByTestId("media").element().getBoundingClientRect();
  const title = screen.getByRole("heading", { name: "Delete?" }).element().getBoundingClientRect();
  expect(title.left - media.right).toBeCloseTo(gap, 0);
});
