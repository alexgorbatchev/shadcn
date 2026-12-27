import type { ReactElement } from "react";
import { expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "../Toolbar";
import "../../../.storybook/preview.css";

const more = page.getByRole("button", { name: "More actions" });

function Status({ label }: { label: string }): ReactElement {
  return (
    <div style={{ width: 240 }}>
      <Toolbar aria-label="Status">
        <ToolbarButton>{label}</ToolbarButton>
        <ToolbarButton>Refresh</ToolbarButton>
      </Toolbar>
    </div>
  );
}

test("makes room when a control's text grows, and takes the control back when it shrinks", async () => {
  const screen = await render(<Status label="Ready" />);
  await expect.element(page.getByRole("button", { name: "Refresh" })).toBeVisible();
  await screen.rerender(<Status label="Waiting for the review" />);
  await expect.element(more).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Refresh" })).not.toBeInTheDocument();
  await screen.rerender(<Status label="Ready" />);
  await expect.element(page.getByRole("button", { name: "Refresh" })).toBeVisible();
  await expect.element(more).not.toBeInTheDocument();
});

test("keeps the controls that a menu item cannot stand for", async () => {
  await render(
    <div style={{ width: 200 }}>
      <Toolbar aria-label="Review">
        <DropdownMenu>
          <DropdownMenuTrigger render={<ToolbarButton />}>Sort</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Newest</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <ToolbarButton aria-pressed="mixed">Tag</ToolbarButton>
        <ToolbarButton>Archive</ToolbarButton>
        <ToolbarButton>Delete</ToolbarButton>
      </Toolbar>
    </div>,
  );
  await more.click();
  await expect.element(page.getByRole("menuitem", { name: "Delete" })).toBeVisible();
  expect(page.getByRole("menuitem").elements()).toHaveLength(2);
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByRole("button", { name: "Sort" })).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Tag" })).toBeVisible();
});

test("a link in the menu keeps its address and its click handler", async () => {
  const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  await render(
    <div style={{ width: 120 }}>
      <Toolbar aria-label="Help">
        <ToolbarButton>Report</ToolbarButton>
        <ToolbarLink href="#guide" onClick={onClick}>
          Guide
        </ToolbarLink>
        <ToolbarLink render={<a href="#contact" />}>Contact</ToolbarLink>
      </Toolbar>
    </div>,
  );
  await more.click();
  await expect.element(page.getByRole("menuitem", { name: "Contact" })).toHaveAttribute("href", "#contact");
  const guide = page.getByRole("menuitem", { name: "Guide" });
  await expect.element(guide).toHaveAttribute("href", "#guide");
  await guide.click();
  expect(onClick).toHaveBeenCalledOnce();
  await expect.element(page.getByRole("menu")).not.toBeInTheDocument();
});

test("a control in a disabled group stays disabled in the menu", async () => {
  const onClick = vi.fn();
  await render(
    <div style={{ width: 150 }}>
      <Toolbar aria-label="Edit">
        <ToolbarButton>Rename</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarGroup disabled>
          <ToolbarButton onClick={onClick}>Merge</ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
    </div>,
  );
  await more.click();
  const merge = page.getByRole("menuitem", { name: "Merge" });
  await expect.element(merge).toHaveAttribute("aria-disabled", "true");
  await merge.click({ force: true });
  expect(onClick).not.toHaveBeenCalled();
});

test("gives a field that fills the narrowest toolbar the room of the separators beside it", async () => {
  await render(
    <div style={{ width: 160 }}>
      <Toolbar aria-label="Find">
        <ToolbarButton>Previous</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarInput aria-label="Text" />
        <ToolbarSeparator />
        <ToolbarButton>Next</ToolbarButton>
      </Toolbar>
    </div>,
  );
  await expect.element(more).toBeVisible();
  const toolbar = page.getByRole("toolbar", { name: "Find" }).element().getBoundingClientRect();
  expect(more.element().getBoundingClientRect().right).toBeLessThanOrEqual(toolbar.right);
});

test("a vertical toolbar keeps every control", async () => {
  await render(
    <div style={{ width: 60 }}>
      <Toolbar aria-label="Tools" orientation="vertical">
        <ToolbarButton>Rectangle</ToolbarButton>
        <ToolbarButton>Ellipse</ToolbarButton>
      </Toolbar>
    </div>,
  );
  await expect.element(page.getByRole("button", { name: "Rectangle" })).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Ellipse" })).toBeVisible();
  await expect.element(more).not.toBeInTheDocument();
});
