import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import { FramedImage } from "../../image-viewer";
import { fixture_largeScreenshot, fixture_tallScreenshot } from "../fixtures";

const meta: Meta<typeof FramedImage> = {
  title: "@alexgorbatchev/shadcn/components/data-display/FramedImage",
  component: FramedImage,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          'Import from `@alexgorbatchev/shadcn/image-viewer`. FramedImage shows a screenshot or other supplied image as evidence: a 1px edge in the `media-edge` token, which keeps at least 3:1 against the page in both themes, so a white image in the light theme and a black one in the dark theme still show where they end. `size="intrinsic"` (the default) keeps the image\'s own size within its column and at most 70% of the viewport height, scaled and never cropped; `size="fill"` fills its container\'s width, as in a row of thumbnails; `size="contain"` fits both the width and the height of its container, as in a pane that must not scroll. It takes every `<img>` attribute.',
      },
    },
  },
  args: { src: fixture_largeScreenshot, alt: "Dashboard screenshot" },
  argTypes: { size: { control: "inline-radio", options: ["intrinsic", "fill", "contain"] } },
  render: (args) => (
    <div className="w-full max-w-3xl">
      <FramedImage {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof FramedImage>;

export const Intrinsic: Story = {
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole("img", { name: "Dashboard screenshot" });
    await expect(getComputedStyle(image).borderTopWidth).toBe("1px");
    await waitFor(() => expect(image.getBoundingClientRect().width).toBeLessThanOrEqual(768));
  },
};

export const TallCappedAtSeventyPercentOfTheViewport: Story = {
  args: { src: fixture_tallScreenshot, alt: "Tall page" },
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole("img", { name: "Tall page" });
    const viewportHeight = canvasElement.ownerDocument.documentElement.clientHeight;
    await waitFor(() => expect(image.getBoundingClientRect().height).toBeGreaterThan(0));
    const box = image.getBoundingClientRect();
    await expect(box.height).toBeLessThanOrEqual(viewportHeight * 0.7 + 1);
    await expect(box.width / box.height).toBeCloseTo(800 / 1200, 1);
  },
};

/** In a flex column, as in a figure with a caption, a tall image keeps its ratio instead of stretching to the width. */
export const TallInFlexColumn: Story = {
  args: { src: fixture_tallScreenshot, alt: "Tall page" },
  render: (args) => (
    <figure className="flex w-full max-w-3xl flex-col gap-1">
      <FramedImage {...args} />
      <figcaption>Caption</figcaption>
    </figure>
  ),
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole("img", { name: "Tall page" });
    await waitFor(() => expect(image.getBoundingClientRect().height).toBeGreaterThan(0));
    const box = image.getBoundingClientRect();
    await expect(box.width / box.height).toBeCloseTo(800 / 1200, 1);
  },
};

export const Fill: Story = {
  args: { size: "fill" },
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole("img", { name: "Dashboard screenshot" });
    const column = image.parentElement!;
    await waitFor(() => expect(image.getBoundingClientRect().width).toBeCloseTo(column.clientWidth, 0));
  },
};

export const Contain: Story = {
  args: { size: "contain", src: fixture_tallScreenshot, alt: "Tall page" },
  render: (args) => (
    <div className="flex h-64 w-96 justify-center">
      <FramedImage {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole("img", { name: "Tall page" });
    await waitFor(() => expect(image.getBoundingClientRect().height).toBeGreaterThan(0));
    const box = image.getBoundingClientRect();
    await expect(box.height).toBeLessThanOrEqual(256);
    // The edge follows the image, so the box has the image's own shape and not the container's.
    await expect(box.width / box.height).toBeCloseTo(800 / 1200, 1);
  },
};
