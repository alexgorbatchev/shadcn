import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useRef, useState, type ReactElement } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Button } from "../../Button";
import { FocusTarget } from "../../FocusTarget";
import { Text } from "../../Text";

const meta: Meta<typeof FocusTarget> = {
  title: "@alexgorbatchev/shadcn/components/navigation/FocusTarget",
  component: FocusTarget,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "FocusTarget is content the app moves focus to, such as the message a link opens, so the next Tab and a screen reader continue from there. The Tab key skips it and it draws no focus ring, because nothing on it can be operated. Set `marked` to show where a jump landed with the two-tone mark. Pass `render` for a semantic element, such as `render={<li />}`.",
      },
    },
  },
  args: { children: "The message the link opened." },
};
export default meta;
type Story = StoryObj<typeof FocusTarget>;

function JumpExample(): ReactElement {
  const target = useRef<HTMLDivElement>(null);
  const [isMarked, setMarked] = useState(false);
  return (
    <div className="flex max-w-sm flex-col items-start gap-6 p-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setMarked(true);
          target.current?.focus();
        }}
      >
        Show the answer
      </Button>
      <FocusTarget ref={target} marked={isMarked} role="article" aria-label="Answer">
        <Text size="sm">Keep the cache for one hour.</Text>
      </FocusTarget>
      <Button size="sm">After the answer</Button>
    </div>
  );
}

export const Default: Story = {
  render: (args) => <FocusTarget {...args} data-testid="target" />,
  play: async ({ canvasElement }) => {
    const target = within(canvasElement).getByTestId("target");
    await expect(target).toHaveAttribute("tabindex", "-1");
    target.focus();
    await expect(target).toHaveFocus();
    await expect(getComputedStyle(target).outlineStyle).toBe("none");
  },
};

export const Marked: Story = {
  render: () => <JumpExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Show the answer" }));
    const target = canvas.getByRole("article", { name: "Answer" });
    await expect(target).toHaveFocus();
    await expect(getComputedStyle(target).outlineStyle).toBe("solid");
    // Focus moves on from the target, which is no stop of its own.
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After the answer" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(canvas.getByRole("button", { name: "Show the answer" })).toHaveFocus();
  },
};
