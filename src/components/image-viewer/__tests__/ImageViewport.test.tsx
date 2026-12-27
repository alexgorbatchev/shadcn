import { useRef, type ReactElement } from "react";
import { assert, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { ThemeProvider } from "../../ThemeProvider";
import { ImageViewport } from "../ImageViewport";
import type { ImageZoom } from "../types";
import "../../../../.storybook/preview.css";

function ViewportFixture({ zoom }: { zoom: ImageZoom }): ReactElement {
  const center = useRef({ x: 0.5, y: 0.5 });
  return (
    <ThemeProvider forcedTheme="dark">
      <div data-testid="frame" className="flex h-[120px] w-[192px]">
        <ImageViewport label="Preview" zoom={zoom} naturalSize={{ width: 384, height: 240 }} center={center}>
          <div aria-hidden="true" className="absolute inset-0 bg-white" />
        </ImageViewport>
      </div>
    </ThemeProvider>
  );
}

async function captureFrame(): Promise<ImageData> {
  const png = await page.screenshot({ element: page.getByTestId("frame"), save: false });
  const image = new Image();
  image.src = `data:image/png;base64,${png}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d");
  assert(context);
  context.drawImage(image, 0, 0);
  return context.getImageData(0, 0, canvas.width, canvas.height);
}

function edgePixels({ data, width, height }: ImageData): number[][] {
  const middleX = Math.floor(width / 2);
  const middleY = Math.floor(height / 2);
  return [
    [1, middleY],
    [width - 2, middleY],
    [middleX, 1],
    [middleX, height - 2],
  ].map(([x, y]) => {
    const offset = (y * width + x) * 4;
    return Array.from(data.slice(offset, offset + 3));
  });
}

test.each(["fit", 1] as const)(
  "keyboard focus paints each viewport edge above a full-width image at zoom %s",
  async (zoom) => {
    await render(<ViewportFixture zoom={zoom} />);
    const stage = page.getByRole("region", { name: zoom === "fit" ? "Preview, 50%" : "Preview, 100%" });
    await expect.element(stage).toBeVisible();
    const unfocused = edgePixels(await captureFrame());
    await userEvent.tab();
    await expect.element(stage).toHaveFocus();
    const focused = edgePixels(await captureFrame());
    focused.forEach((pixel, edge) => {
      // Fractional screen pixels can blend the focus edge with the image.
      const change = Math.max(...pixel.map((channel, index) => Math.abs(channel - unfocused[edge][index])));
      expect(change, `edge ${edge + 1}`).toBeGreaterThan(40);
    });
  },
);
