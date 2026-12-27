import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { paint } from "./controlBoundary";

type Rgb = readonly [number, number, number];

/** Reads the colour painted at a CSS-pixel position measured from the element's top-left corner. */
export type PaintedPixels = (x: number, y: number) => Rgb;

// Screenshots antialias and colour-manage a little differently per engine; distinct palette colours differ far more.
const channelTolerance = 12;

/** Vitest shrinks a test page that is taller than the browser window; this one fits, so its pixels are exact. */
export async function fitViewport(): Promise<void> {
  await page.viewport(640, 600);
}

/** Takes a screenshot of the element, so what it reads is what overlapping and clipping layers leave visible. */
export async function readPaintedPixels(element: HTMLElement): Promise<PaintedPixels> {
  const image = new Image();
  image.src = `data:image/png;base64,${await page.screenshot({ element, save: false })}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("A 2D canvas context is required to read pixels.");
  context.drawImage(image, 0, 0);
  return (x, y) => {
    const [red = 0, green = 0, blue = 0] = context.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
    return [red, green, blue];
  };
}

/** The colour a token paints inside the element, such as `var(--ring)`. */
export function tokenColor(element: HTMLElement, token: string): Rgb {
  const probe = document.createElement("span");
  probe.style.color = token;
  element.append(probe);
  const color = paint(getComputedStyle(probe).color, [255, 255, 255]);
  probe.remove();
  return color;
}

export function isSameColor(first: Rgb, second: Rgb): boolean {
  return first.every((channel, index) => Math.abs(channel - (second[index] ?? 0)) <= channelTolerance);
}
