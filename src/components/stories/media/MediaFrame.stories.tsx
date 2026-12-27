import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { Badge } from "../../Badge";
import { MediaFrame } from "../../MediaFrame";

const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='400'%3E%3Crect width='300' height='400' fill='%230d9488'/%3E%3C/svg%3E";

const meta: Meta<typeof MediaFrame> = {
  title: "@alexgorbatchev/shadcn/components/media/MediaFrame",
  component: MediaFrame,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "MediaFrame is the black, rounded surface behind a video or picture. Media of another shape leaves black bars. `ratio` fixes its shape; without it the parent or the media sizes it. It is positioned, so a badge or control can lie over the media.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof MediaFrame>;

export const Letterboxed: Story = {
  render: () => (
    <div className="w-80">
      <MediaFrame ratio={16 / 9} data-testid="frame">
        <img src={PICTURE} alt="A tall picture" className="size-full object-contain" />
        <div className="absolute end-2 top-2">
          <Badge variant="secondary">2:14</Badge>
        </div>
      </MediaFrame>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByTestId("frame");
    const box = frame.getBoundingClientRect();
    await expect(box.width / box.height).toBeCloseTo(16 / 9, 1);
    await expect(getComputedStyle(frame).backgroundColor).toBe("rgb(0, 0, 0)");
    await expect(getComputedStyle(frame).overflow).toBe("hidden");
    await expect(canvas.getByAltText("A tall picture").getBoundingClientRect().height).toBeLessThanOrEqual(box.height);
  },
};

export const SizedByItsParent: Story = {
  render: () => (
    <div className="flex h-48 w-80 flex-col">
      <MediaFrame data-testid="frame" className="min-h-0 flex-1" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId("frame").getBoundingClientRect().height).toBe(192);
  },
};
