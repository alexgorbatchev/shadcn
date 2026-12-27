import { expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { commands } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { ImagePicker } from "../ImagePicker";
import "../../../.storybook/preview.css";

test("downloads the existing image once to show the full preview", async () => {
  const url = new URL("/src/components/stories/fixtures/avatar.svg?preview=full", window.location.origin);
  await commands.beginResourceRequests(url.href);
  let requests: string[];
  try {
    const screen = await render(
      <ImagePicker src={url.href} label="Cover artwork" onFileChange={vi.fn()} onClear={vi.fn()} />,
    );
    const image = screen.getByRole("img", { name: "Cover artwork" });
    await expect.element(image).toBeVisible();
    const preview = image.element();
    if (!(preview instanceof HTMLImageElement)) throw new Error("Expected a preview image");
    await preview.decode();
  } finally {
    requests = await commands.endResourceRequests();
  }
  expect(requests.filter((request) => request === url.href)).toEqual([url.href]);
});

test("leaves only the placeholder visible when an existing image fails to load", async () => {
  const screen = await render(
    <ImagePicker src="data:image/png;base64,ZmFpbGVk" label="Cover artwork" onFileChange={vi.fn()} onClear={vi.fn()} />,
  );
  const figure = screen.getByRole("figure", { name: "Cover artwork" }).element();
  const image = figure.querySelector("img");
  if (!image) throw new Error("The preview was not mounted");
  await expect(image.decode()).rejects.toThrow();
  await expect.element(image).not.toBeVisible();
  await expect.element(figure.querySelector<HTMLElement>('[data-slot="avatar-fallback"]')).toBeVisible();
  await expect.element(screen.getByRole("button", { name: "Unset image" })).toBeEnabled();
});
