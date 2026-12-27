import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { Fade } from "../../Fade";
import { Text } from "../../Text";

const meta: Meta<typeof Fade> = {
  title: "@alexgorbatchev/shadcn/components/feedback/Fade",
  component: Fade,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "Fade brings its content in and dims it afterwards, such as the entries of a live feed that age. `enter` is `none`, `fade`, or `drop`, which also moves the content down from just above; with reduced motion `drop` only fades. `opacity` runs from 0 to 1 and eases to a new value. It has no look or layout of its own, and `render` makes it another element, such as `<li>`. Text loses contrast as it fades, so fade only what a person no longer has to read.",
      },
    },
  },
  args: { children: "Deployment finished" },
  argTypes: {
    enter: { control: "select", options: ["none", "fade", "drop"] },
    opacity: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
  },
};
export default meta;
type Story = StoryObj<typeof Fade>;

export const Dimmed: Story = {
  args: { opacity: 0.8 },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Deployment finished")).toHaveStyle({ opacity: "0.8" });
  },
};

export const Feed: Story = {
  render: function Render() {
    const [entries, setEntries] = useState(["Build started"]);
    return (
      <div className="flex w-64 flex-col items-start gap-2">
        <Button onClick={() => setEntries((held) => [`Build ${held.length + 1} started`, ...held])}>
          <PlusIcon aria-hidden="true" />
          Add an entry
        </Button>
        <ul aria-label="Latest events" className="flex w-full flex-col gap-1">
          {entries.map((entry, index) => (
            <Fade key={entry} render={<li />} enter="drop" opacity={Math.max(0.7, 1 - index * 0.1)}>
              <Text render={<span />}>{entry}</Text>
            </Fade>
          ))}
        </ul>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Add an entry" }));
    const [newest, older] = canvas.getAllByRole("listitem");
    await expect(newest).toHaveTextContent("Build 2 started");
    // Once the entry has arrived it shows at its own opacity, and the older one has dimmed.
    await waitFor(() => expect(newest).toHaveStyle({ opacity: "1" }));
    await waitFor(() => expect(older).toHaveStyle({ opacity: "0.9" }));
  },
};
