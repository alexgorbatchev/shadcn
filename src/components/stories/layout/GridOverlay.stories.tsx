import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { Card, CardContent, CardHeader, CardTitle } from "../../Card";
import { GridOverlay } from "../../GridOverlay";

const meta: Meta<typeof GridOverlay> = {
  title: "@alexgorbatchev/shadcn/components/layout/GridOverlay",
  component: GridOverlay,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      // The overlay covers its whole document, so each docs example needs a document of its own.
      story: { inline: false, iframeHeight: 240 },
      description: {
        component:
          "GridOverlay draws numbered columns over the whole viewport, to align an interface to. `columns` defaults to 32. It has 16px margins and 8px gutters, takes no pointer input, and is hidden from assistive technology. It opens in the browser's top layer, so it can be rendered anywhere in the tree. Column numbers are left out where a column is narrower than 1rem. Render it only while the grid is wanted: the app owns the switch, such as a menu item or a keyboard shortcut, and any memory of it.",
      },
    },
  },
  args: { columns: 32 },
  argTypes: { columns: { control: { type: "number", min: 1 } } },
  render: (args) => (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Harbor walk</CardTitle>
        </CardHeader>
        <CardContent>Align this card to the columns drawn over it.</CardContent>
      </Card>
      <GridOverlay {...args} />
    </>
  ),
};
export default meta;
type Story = StoryObj<typeof GridOverlay>;

function overlayOf(canvasElement: HTMLElement) {
  const overlay = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-slot="grid-overlay"]')!;
  const view = canvasElement.ownerDocument.defaultView!;
  const columns = [...overlay.querySelectorAll('[data-slot="grid-overlay-column"]')];
  return { overlay, view, boxes: columns.map((column) => column.getBoundingClientRect()), columns };
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const { overlay, view, boxes } = overlayOf(canvasElement);
    await expect(overlay.matches(":popover-open")).toBe(true);
    await expect(boxes).toHaveLength(32);
    await expect(boxes[0]!.left).toBeCloseTo(16, 0);
    await expect(view.document.documentElement.clientWidth - boxes[31]!.right).toBeCloseTo(16, 0);
    await expect(boxes[1]!.left - boxes[0]!.right).toBeCloseTo(8, 0);
    await expect(boxes[0]!.height).toBeCloseTo(view.innerHeight, 0);
    for (const box of boxes) await expect(box.width).toBeCloseTo(boxes[0]!.width, 0);
    // Clicks reach what is under the grid.
    const title = within(canvasElement).getByText("Harbor walk");
    const { left, top, height } = title.getBoundingClientRect();
    await expect(view.document.elementFromPoint(left + 2, top + height / 2)).toBe(title);
  },
};

export const TwelveColumns: Story = {
  args: { columns: 12 },
  play: async ({ canvasElement }) => {
    const { boxes, columns } = overlayOf(canvasElement);
    await expect(boxes).toHaveLength(12);
    await expect(columns.map((column) => column.textContent)).toEqual(
      Array.from({ length: 12 }, (_, index) => String(index + 1)),
    );
  },
};
