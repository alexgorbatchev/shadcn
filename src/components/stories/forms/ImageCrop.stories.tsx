import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { FileOutputIcon } from "lucide-react";
import { expect, fn, within, waitFor } from "storybook/test";
import { useState } from "react";
import { ImageCrop, cropToCanvas, convertToPercentCrop, type Crop, type PixelCrop } from "../../image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Button } from "../../Button";
const image =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='240'%3E%3Crect width='320' height='240' fill='%232468ac'/%3E%3C/svg%3E";
const meta: Meta<typeof ImageCrop> = {
  title: "@alexgorbatchev/shadcn/components/forms/ImageCrop",
  component: ImageCrop,
  tags: ["autodocs", "test"],
  args: { onChange: fn(), onComplete: fn() },
  render: (args) => {
    const [crop, setCrop] = useState<Crop>({ unit: "px", x: 20, y: 20, width: 100, height: 100 });
    return (
      <ImageCrop
        {...args}
        crop={crop}
        onChange={(pixel, percent) => {
          setCrop(pixel);
          args.onChange(pixel, percent);
        }}
      >
        <img src={image} alt="Image to crop" width={320} height={240} />
      </ImageCrop>
    );
  },
};
export default meta;
type Story = StoryObj<typeof ImageCrop>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByRole("img")).toHaveProperty("complete", true));
    const area = c.getByRole("group", { name: "Use the arrow keys to move the crop selection area" });
    area.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(args.onChange).toHaveBeenCalledWith(expect.objectContaining({ x: 21 }), expect.anything());
    await expect(args.onComplete).toHaveBeenCalled();
  },
};
const exportSelection: PixelCrop = { unit: "px", x: 20, y: 20, width: 100, height: 80 };

export const Export: Story = {
  render: (args) => {
    const [size, setSize] = useState("");
    return (
      <div className="flex flex-col items-start gap-3">
        <div role="img" aria-label="Fixed 100 by 80 pixel crop of the source image" className="max-w-full">
          <div inert>
            <ImageCrop {...args} disabled crop={convertToPercentCrop(exportSelection, 320, 240)}>
              <img src={image} alt="" width={320} height={240} />
            </ImageCrop>
          </div>
        </div>
        <Button
          onClick={async () => {
            setSize("");
            // Use the original image's pixels even when the preview shrinks to fit a phone.
            const source = new Image();
            source.src = image;
            await source.decode();
            const canvas = document.createElement("canvas");
            await cropToCanvas(source, canvas, exportSelection);
            setSize(`${canvas.width} × ${canvas.height}`);
          }}
        >
          <FileOutputIcon data-icon="inline-start" />
          Export crop
        </Button>
        <output aria-label="Export dimensions">{size ? `Export dimensions: ${size}` : ""}</output>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const preview = c.getByRole("img", { name: /Fixed 100 by 80/ });
    const source = preview.querySelector("img")!;
    await waitFor(() => expect(source).toHaveProperty("complete", true));
    const crop = preview.querySelector(".ReactCrop__crop-selection")!;
    await expect(crop).toBeVisible();
    await expect(crop.getBoundingClientRect().width / source.getBoundingClientRect().width).toBeCloseTo(100 / 320, 2);
    await expect(crop.getBoundingClientRect().height / source.getBoundingClientRect().height).toBeCloseTo(80 / 240, 2);
    const button = c.getByRole("button", { name: "Export crop" });
    await expect(button.getBoundingClientRect().top).toBeGreaterThan(
      c.getByRole("img").getBoundingClientRect().bottom + 2,
    );
    // The preview test uses native Tab traversal. The simulated Tab key includes inert descendants.
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const dimensions = c.getByRole("status", { name: "Export dimensions" });
    const ratio = window.devicePixelRatio;
    await waitFor(() =>
      expect(dimensions).toHaveTextContent(`Export dimensions: ${Math.floor(100 * ratio)} × ${Math.floor(80 * ratio)}`),
    );
    await expect(dimensions.getBoundingClientRect().top).toBeGreaterThan(button.getBoundingClientRect().bottom + 2);
  },
};
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, userEvent, args }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("img"));
    await userEvent.keyboard("{ArrowRight}");
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};
