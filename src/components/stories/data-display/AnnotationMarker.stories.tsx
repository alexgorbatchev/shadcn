import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { AnnotationMarker } from "../../AnnotationMarker";
import { Text } from "../../Text";

const onOpen = fn();
const BOX = { left: 0, top: 0, width: 200, height: 24 };

const meta: Meta<typeof AnnotationMarker> = {
  title: "@alexgorbatchev/shadcn/components/data-display/AnnotationMarker",
  component: AnnotationMarker,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "AnnotationMarker marks a passage or an element from a layer above it, without touching the content. `text` tints a commented passage and draws a line under it, `tint` covers a whole element, `line` draws the line alone and `target` is the two-tone mark of a jump target. Place it with `box` in a positioned layer over the content; `color` takes an author's colour. `interactive` lets it take the pointer: it is hidden from assistive technology, so give the same action to a control people reach by keyboard. Use `ImageRegionMarker` for a region of an image.",
      },
    },
  },
  args: { box: BOX },
  argTypes: {
    variant: { control: "select", options: ["text", "tint", "line", "target"] },
    color: { control: "color" },
  },
  decorators: [
    (Story) => (
      <div className="p-4">
        <div className="relative w-full max-w-72">
          <Text size="base">The cache answers first, then the server.</Text>
          <Story />
        </div>
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof AnnotationMarker>;

export const Passage: Story = {
  render: (args) => <AnnotationMarker {...args} data-testid="marker" />,
  play: async ({ canvasElement }) => {
    const marker = within(canvasElement).getByTestId("marker");
    const style = getComputedStyle(marker);
    await expect(marker).toHaveAttribute("aria-hidden", "true");
    await expect(style.borderBottomWidth).toBe("2px");
    await expect(style.width).toBe("200px");
    // The pointer reaches the text under it, so people can still select it.
    await expect(style.pointerEvents).toBe("none");
  },
};

export const Element: Story = { args: { variant: "tint" } };

export const Target: Story = { args: { variant: "target" } };

export const AuthorColor: Story = {
  args: { color: "rgb(0, 128, 0)" },
  render: (args) => <AnnotationMarker {...args} data-testid="marker" />,
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("marker"));
    await expect(style.borderBottomColor).toBe("rgb(0, 128, 0)");
  },
};

/** The line is 2px high; its target reaches past it, so it is easy to click. */
export const InteractiveLine: Story = {
  args: { variant: "line", interactive: true, box: { left: 0, top: 24, width: 200 }, onClick: onOpen },
  render: (args) => <AnnotationMarker {...args} data-testid="marker" />,
  play: async ({ canvasElement }) => {
    onOpen.mockClear();
    const marker = within(canvasElement).getByTestId("marker");
    const box = marker.getBoundingClientRect();
    await expect(document.elementFromPoint(box.left + 20, box.top - 3)).toBe(marker);
    await userEvent.click(marker);
    await expect(onOpen).toHaveBeenCalledTimes(1);
  },
};
