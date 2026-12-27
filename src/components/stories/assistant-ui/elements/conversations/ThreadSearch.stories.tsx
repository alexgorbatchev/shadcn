import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ThreadSearch } from "../../../../assistant-ui/elements/ThreadSearch.js";
import { ShadowThreadSearchFixture } from "../fixtures/nz/ShadowThreadSearchFixture.js";
import { expectCentredOn, expectInOrder, expectInside, expectSameStart } from "../geometry.js";
const meta: Meta<typeof ThreadSearch> = {
  component: ThreadSearch,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ThreadSearch",
  render: (args) => <ThreadSearch {...args} />,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof ThreadSearch>;
export const Default: Story = {
  args: {
    threads: [{ id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true }],
    query: "",
    activeId: "one",
    onQueryChange: fn(),
    onActiveChange: fn(),
    onSelect: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("option", { name: /Workspace review/ }));
    await expect(args.onSelect).toHaveBeenCalledWith("one");
    await userEvent.type(canvas.getByRole("combobox", { name: "Search threads" }), "s");
    await expect(args.onQueryChange).toHaveBeenCalledWith("s");
    const option = canvas.getByRole("option", { name: /Workspace review/ });
    const title = canvas.getByText("Workspace review");
    const preview = canvas.getByText("Source inspection");
    await expectInside(title, option);
    await expectInside(preview, option);
    await expectSameStart(title, preview);
    await expect(preview.getBoundingClientRect().top).toBeGreaterThanOrEqual(title.getBoundingClientRect().bottom);
  },
};
export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };
export const KeyboardNavigation: Story = {
  args: {
    threads: [
      { id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true },
      { id: "two", title: "Release", group: "Yesterday", preview: "Publish package" },
    ],
    query: "",
    activeId: "filtered",
    onActiveChange: fn(),
    onSelect: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox", { name: "Search threads" });
    await expect(input).not.toHaveAttribute("aria-activedescendant");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}");
    await expect(args.onActiveChange).toHaveBeenLastCalledWith("one");
    await userEvent.keyboard("{ArrowUp}");
    await expect(args.onActiveChange).toHaveBeenLastCalledWith("two");
    await userEvent.keyboard("{Enter}");
    await expect(args.onSelect).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("option", { name: "Release Publish package" }));
    await expect(args.onSelect).toHaveBeenCalledWith("two");
  },
};
export const PinResults: Story = {
  args: { ...KeyboardNavigation.args, activeId: "one", onQueryChange: fn(), onPinnedChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const result = canvas.getByRole("gridcell", { name: "Workspace review Source inspection" });
    const unpin = canvas.getByRole("button", { name: "Unpin Workspace review" });
    await expect(result).not.toContainElement(unpin);
    await expectInOrder(result, unpin);
    await expectCentredOn(unpin, canvas.getByText("Workspace review"));
    await userEvent.click(unpin);
    await expect(args.onPinnedChange).toHaveBeenLastCalledWith("one", false);
    await userEvent.click(canvas.getByRole("button", { name: "Pin Release" }));
    await expect(args.onPinnedChange).toHaveBeenLastCalledWith("two", true);
    await expect(args.onSelect).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("combobox", { name: "Search threads" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(args.onActiveChange).toHaveBeenLastCalledWith("two");
    await userEvent.click(result);
    await expect(args.onSelect).toHaveBeenCalledWith("one");
  },
};
export const SelectActiveWithEnter: Story = {
  ...Default,
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("combobox", { name: "Search threads" }));
    await userEvent.keyboard("{Enter}");
    await expect(args.onSelect).toHaveBeenCalledWith("one");
  },
};
export const NoMatches: Story = {
  args: { threads: [], query: "missing", activeId: "", onActiveChange: fn(), onSelect: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toHaveTextContent("No thread matches “missing”");
    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.keyboard("{ArrowDown}{ArrowUp}{Enter}");
    await expect(args.onActiveChange).not.toHaveBeenCalled();
    await expect(args.onSelect).not.toHaveBeenCalled();
  },
};
export const ReadOnlyResults: Story = {
  args: { ...KeyboardNavigation.args, activeId: "one", onSelect: undefined, onActiveChange: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("option", { name: "Workspace review Source inspection" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(canvas.getByRole("option", { name: "Release Publish package" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expectSameStart(canvas.getByText("Workspace review"), canvas.getByText("Release"));
    const input = canvas.getByRole("combobox");
    await expect(input).toHaveAttribute("readonly");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}{ArrowUp}{Enter}a");
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
export const KeyboardScrollInShadowRoot: Story = {
  render: () => <ShadowThreadSearchFixture />,
  play: async ({ canvasElement }) => {
    const host = within(canvasElement).getByTestId("ShadowThreadSearchFixture");
    const content = host.shadowRoot?.querySelector<HTMLElement>('[data-testid="ShadowThreadSearchFixture--content"]');
    if (!content) throw new Error("Expected the native shadow-root search fixture");
    const canvas = within(content);
    const panel = canvas.getByTestId("ThreadSearch");
    const input = canvas.getByRole("combobox", { name: "Search threads" });
    const viewport = canvas.getByRole("listbox", { name: "Threads" });
    await userEvent.click(input);
    const inputTop = input.getBoundingClientRect().top;
    await userEvent.keyboard("{ArrowUp}");
    const last = canvas.getByRole("option", { name: "Thread 23 Conversation 23" });
    await expect(last).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await expectInside(last, viewport);
    await expect(viewport.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(
      2,
    );
    await expectInside(input, panel);
    await expect(input.getBoundingClientRect().top).toBeCloseTo(inputTop);

    await userEvent.keyboard("{ArrowDown}");
    const first = canvas.getByRole("option", { name: "Thread 0 Conversation 0" });
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expectInside(first, viewport);
    await expect(viewport.scrollTop).toBe(0);
    await expectInside(canvas.getByText("Today"), viewport);
    await expect(first.getBoundingClientRect().top - viewport.getBoundingClientRect().top).toBeGreaterThanOrEqual(2);
    await expect(input.getBoundingClientRect().top).toBeCloseTo(inputTop);
    await expect(host.shadowRoot?.activeElement).toBe(input);
    await expect(content.querySelector('[data-slot="scroll-area-thumb"]')).toBeVisible();
  },
};
