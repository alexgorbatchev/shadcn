import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { MessageSquareIcon, SquareDashedIcon, XIcon } from "lucide-react";
import { expect, fn, waitFor, within } from "storybook/test";
import { PanelHeader } from "../../PanelHeader";
import { Button } from "../../Button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../Tooltip";
import { Kbd } from "../../Kbd";

const close = fn();
const commentOnPage = fn();

const meta: Meta<typeof PanelHeader> = {
  title: "@alexgorbatchev/shadcn/components/layout/PanelHeader",
  component: PanelHeader,
  argTypes: { headingProps: { table: { type: { summary: 'Omit<ComponentProps<"h2">, "children">' } } } },
  tags: ["autodocs", "test"],
  args: {
    title: "Comments",
    count: 3,
    actions: (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="secondary"
              size="icon-sm"
              hitArea="large"
              aria-label="Close comments"
              aria-keyshortcuts="Escape"
              onClick={close}
            >
              <XIcon />
            </Button>
          }
        />
        <TooltipContent align="end">
          Close comments <Kbd>Esc</Kbd>
        </TooltipContent>
      </Tooltip>
    ),
    toolbar: (
      <>
        <Button size="sm" onClick={commentOnPage}>
          <MessageSquareIcon data-icon="inline-start" />
          Comment on page
        </Button>
        <Button size="sm" variant="outline">
          <SquareDashedIcon data-icon="inline-start" />
          Select a region
        </Button>
      </>
    ),
  },
  render: (args) => (
    <div className="mt-6 max-w-sm border border-border p-panel">
      <PanelHeader {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof PanelHeader>;

export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { name: "Comments 3", level: 2 });
    const closeButton = canvas.getByRole("button", { name: "Close comments" });
    // The close button sits on the heading's row, centred on it; the actions take the next row, sharing one height.
    const headingBox = heading.getBoundingClientRect();
    const closeBox = closeButton.getBoundingClientRect();
    await expect(Math.abs(headingBox.top + headingBox.height / 2 - (closeBox.top + closeBox.height / 2))).toBeLessThan(
      1,
    );
    const commentButton = canvas.getByRole("button", { name: "Comment on page" });
    const regionButton = canvas.getByRole("button", { name: "Select a region" });
    await expect(commentButton.getBoundingClientRect().top).toBeGreaterThan(headingBox.bottom);
    await expect(commentButton.getBoundingClientRect().top).toBe(regionButton.getBoundingClientRect().top);
    await expect(commentButton.getBoundingClientRect().height).toBe(regionButton.getBoundingClientRect().height);
    await expect(commentButton.getBoundingClientRect().left).toBe(headingBox.left);
    await userEvent.tab();
    await userEvent.tab();
    await expect(commentButton).toHaveFocus();
    // Leave visible space beyond the primary action's offset focus outline.
    await expect(
      regionButton.getBoundingClientRect().left - commentButton.getBoundingClientRect().right,
    ).toBeGreaterThanOrEqual(6);
    await userEvent.tab();
    await expect(regionButton).toHaveFocus();
    await userEvent.hover(closeButton);
    const tooltip = () => canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"][data-open]');
    await waitFor(async () => {
      const popup = tooltip();
      await expect(popup).toHaveTextContent("Close comments Esc");
      await expect(popup!.getBoundingClientRect().bottom).toBeLessThan(heading.getBoundingClientRect().top - 2);
    });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip()).not.toBeInTheDocument());
    await expect(regionButton).toHaveFocus();
    await userEvent.click(closeButton);
    await expect(close).toHaveBeenCalledOnce();
    await userEvent.click(commentButton);
    await expect(commentOnPage).toHaveBeenCalledOnce();
  },
};

export const TitleOnly: Story = {
  args: { count: undefined, actions: undefined, toolbar: undefined, headingLevel: 3 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Comments", level: 3 })).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const FocusableHeading: Story = {
  args: { headingProps: { tabIndex: -1, id: "panel-heading" } },
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByRole("heading", { name: "Comments 3" });
    heading.focus();
    await expect(heading).toHaveFocus();
    await expect(heading).toHaveAttribute("id", "panel-heading");
  },
};
