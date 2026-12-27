import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import { MessageSquarePlusIcon } from "lucide-react";
import { Button } from "../../Button.js";
import { SelectionAction } from "../../SelectionAction.js";

const meta: Meta<typeof SelectionAction> = {
  title: "@alexgorbatchev/shadcn/components/actions/SelectionAction",
  // Keep published story and Docs links when moving into the shared actions group.
  id: "actions-selectionaction",
  component: SelectionAction,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof SelectionAction>;

function SelectionExample({ width = "w-screen" }: { width?: string }): ReactElement {
  const block = useRef<HTMLElement>(null);
  const [isSelected, setSelected] = useState(false);
  useEffect(() => {
    const update = () => {
      const selection = document.getSelection();
      setSelected(Boolean(selection && !selection.isCollapsed && block.current?.contains(selection.anchorNode)));
    };
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, []);
  return (
    <div className="h-[80vh] overflow-auto pt-24">
      <section ref={block} className={`relative h-[130vh] ${width}`}>
        <p>Beginning of the content.</p>
        <p className="absolute top-[42vh]">Choose this text to reveal the action.</p>
      </section>
      {isSelected && block.current && (
        <SelectionAction anchor={block.current}>
          <Button size="sm" onMouseDown={(event) => event.preventDefault()}>
            <MessageSquarePlusIcon aria-hidden="true" data-icon="inline-start" />
            Comment on selected text
          </Button>
        </SelectionAction>
      )}
    </div>
  );
}

export const FollowsSelectionInTallBlock: Story = {
  render: () => <SelectionExample />,
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const line = canvas.getByText("Choose this text to reveal the action.");
    const doc = line.ownerDocument;
    const range = doc.createRange();
    range.selectNodeContents(line);
    doc.getSelection()?.addRange(range);
    const button = await canvas.findByRole("button", { name: "Comment on selected text" });
    const checkPlacement = () => {
      const text = range.getBoundingClientRect();
      const rect = button.getBoundingClientRect();
      const gap = Math.max(rect.top - text.bottom, text.top - rect.bottom);
      expect(gap).toBeGreaterThanOrEqual(0);
      expect(gap).toBeLessThan(12);
    };
    await waitFor(checkPlacement);
    expect(button.parentElement?.previousElementSibling).toBe(line.parentElement);
    const scroll = line.parentElement?.parentElement;
    if (scroll) scroll.scrollTop = 45;
    await waitFor(checkPlacement);
    // Some content renderers retain the semantic wrapper without giving it a layout box.
    if (line.parentElement) line.parentElement.style.display = "contents";
    await waitFor(checkPlacement);
    doc.getSelection()?.removeAllRanges();
    await waitFor(() => expect(canvasElement.querySelector('[data-slot="selection-action"]')).toBeNull());
  },
};

export const StaysNearShortSelection: Story = {
  render: () => <SelectionExample width="w-[min(65vw,28rem)]" />,
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const line = canvas.getByText("Choose this text to reveal the action.");
    const doc = line.ownerDocument;
    const range = doc.createRange();
    const text = line.firstChild;
    if (!text) throw new Error("Selection text not rendered");
    range.setStart(text, 0);
    range.setEnd(text, "Choose this".length);
    doc.getSelection()?.addRange(range);
    const button = await canvas.findByRole("button", { name: "Comment on selected text" });
    await waitFor(() => {
      const selected = range.getBoundingClientRect();
      const rect = button.getBoundingClientRect();
      expect(rect.left - selected.right).toBeLessThanOrEqual(12);
      expect(rect.top - selected.bottom).toBeGreaterThanOrEqual(0);
      expect(rect.top - selected.bottom).toBeLessThan(12);
    });
    doc.getSelection()?.removeAllRanges();
    await waitFor(() => expect(canvasElement.querySelector('[data-slot="selection-action"]')).toBeNull());
  },
};
