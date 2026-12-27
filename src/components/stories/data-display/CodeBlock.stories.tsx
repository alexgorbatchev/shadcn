import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, within } from "storybook/test";
import { CodeBlock } from "../../CodeBlock";

const SOURCE = 'flowchart TD\n  request["Request"] --> cache{"In cache?"}\n  cache -->|yes| answer["Answer"]';
const LOG = Array.from({ length: 40 }, (_, line) => `12:00:${String(line).padStart(2, "0")} request ${line} done`).join(
  "\n",
);

const meta: Meta<typeof CodeBlock> = {
  title: "@alexgorbatchev/shadcn/components/data-display/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "CodeBlock shows text exactly as written: source, a command, an address, a prompt or error output. It keeps line breaks and spaces and wraps long lines, so it never widens its container. `size` is `default` for source and logs and `large` for one address or prompt. `maxHeight` stops at `sm` (12rem) or `md` (24rem) and scrolls the rest; a block that scrolls takes keyboard focus, so it requires `aria-label` or `aria-labelledby`. Use `TerminalBlock` for coloured terminal output and `JsonViewer` for JSON.",
      },
    },
  },
  args: { children: SOURCE },
  argTypes: {
    size: { control: "select", options: ["default", "large"] },
    maxHeight: { control: "select", options: [undefined, "sm", "md"] },
  },
};
export default meta;
type Story = StoryObj<typeof CodeBlock>;

export const Default: Story = {
  render: (args) => <CodeBlock {...args} data-testid="code" />,
  play: async ({ canvasElement }) => {
    const block = within(canvasElement).getByTestId("code");
    await expect(block.tagName).toBe("PRE");
    await expect(block.textContent).toBe(SOURCE);
    await expect(getComputedStyle(block).fontVariantLigatures).toBe("none");
    // Nothing to scroll, so it adds no stop for a keyboard.
    await expect(block).not.toHaveAttribute("tabindex");
  },
};

export const Large: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <CodeBlock data-testid="default">https://example.com/guide</CodeBlock>
      <CodeBlock data-testid="large" size="large">
        https://example.com/guide
      </CodeBlock>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const size = (id: string) => Number.parseFloat(getComputedStyle(within(canvasElement).getByTestId(id)).fontSize);
    await expect(size("large")).toBeGreaterThan(size("default"));
  },
};

export const LongLine: Story = {
  args: { children: `https://example.com/${"segment".repeat(40)}` },
  render: (args) => <CodeBlock {...args} data-testid="code" />,
  decorators: [
    (Story) => (
      <div data-testid="column" className="w-56">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const block = canvas.getByTestId("code");
    await expect(block.scrollWidth).toBeLessThanOrEqual(block.clientWidth);
    await expect(block.getBoundingClientRect().width).toBeLessThanOrEqual(
      canvas.getByTestId("column").getBoundingClientRect().width,
    );
  },
};

export const Scrolling: Story = {
  render: () => (
    <CodeBlock maxHeight="sm" aria-label="Server log">
      {LOG}
    </CodeBlock>
  ),
  play: async ({ canvasElement }) => {
    const block = within(canvasElement).getByRole("region", { name: "Server log" });
    await expect(block.scrollHeight).toBeGreaterThan(block.clientHeight);
    await userEvent.tab();
    await expect(block).toHaveFocus();
  },
};
