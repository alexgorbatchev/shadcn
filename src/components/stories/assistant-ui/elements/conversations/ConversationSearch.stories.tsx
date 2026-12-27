import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState } from "react";
import { expect, fn, userEvent, within, waitFor } from "storybook/test";
import { ConversationSearch } from "../../../../assistant-ui/elements/ConversationSearch.js";
const meta: Meta<typeof ConversationSearch> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ConversationSearch",
  component: ConversationSearch,
  tags: ["autodocs", "test"],
  args: {
    query: "keyboard",
    activeIndex: 0,
    hits: [
      { id: "first", before: "Review the ", match: "keyboard", after: " controls.", position: 25 },
      { id: "second", before: "Test the ", match: "keyboard", after: " focus.", position: 75 },
    ],
    onQueryChange: fn(),
    onStep: fn(),
  },
  render: function Interactive(args) {
    const [query, setQuery] = useState(args.query);
    const [activeIndex, setActiveIndex] = useState(args.activeIndex);
    const needle = query.trim().toLowerCase();
    const hits = needle
      ? args.hits.flatMap((hit) => {
          const text = hit.before + hit.match + hit.after;
          const index = text.toLowerCase().indexOf(needle);
          if (index === -1) return [];
          const end = index + needle.length;
          return [{ ...hit, before: text.slice(0, index), match: text.slice(index, end), after: text.slice(end) }];
        })
      : [];
    return (
      <ConversationSearch
        {...args}
        query={query}
        hits={hits}
        activeIndex={activeIndex}
        onQueryChange={
          args.onQueryChange &&
          ((value) => {
            args.onQueryChange?.(value);
            setQuery(value);
            setActiveIndex(0);
          })
        }
        onStep={
          args.onStep &&
          ((delta) => {
            args.onStep?.(delta);
            if (hits.length > 0) setActiveIndex((index) => (index + delta + hits.length) % hits.length);
          })
        }
      />
    );
  },
};
export default meta;
type Story = StoryObj<typeof ConversationSearch>;
export const Matches: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("controls.")).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Next match" }));
    await waitFor(() => expect(canvas.getByText("focus.")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("2/2")).toBeVisible());
    await expect(args.onStep).toHaveBeenLastCalledWith(1);
    await userEvent.click(canvas.getByRole("button", { name: "Previous match" }));
    await waitFor(() => expect(canvas.getByText("controls.")).toBeVisible());
    await expect(args.onStep).toHaveBeenLastCalledWith(-1);
    const input = canvas.getByRole("textbox", { name: "Find in conversation" });
    await userEvent.clear(input);
    await expect(canvas.queryByText("keyboard")).not.toBeInTheDocument();
    await expect(canvas.getByText("0")).toBeVisible();
    await userEvent.type(input, "focus");
    await expect(input).toHaveValue("focus");
    await expect(args.onQueryChange).toHaveBeenLastCalledWith("focus");
    // The result fades in again when the text for it changes.
    await waitFor(() => expect(canvas.getByText("focus", { selector: "mark" })).toBeVisible());
    await expect(canvas.getByText("1/1")).toBeVisible();
  },
};
export const Empty: Story = {
  args: { hits: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("0")).toBeVisible());
    await expect(canvas.getByRole("button", { name: "Next match" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Previous match" })).toBeDisabled();
  },
};
export const ReadOnly: Story = {
  args: { onQueryChange: undefined, onStep: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("textbox", { name: "Find in conversation" })).toHaveAttribute("readonly");
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
