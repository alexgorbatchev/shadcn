import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { PlusIcon } from "lucide-react";
import { expect, fn, within } from "storybook/test";
import { PageHeader } from "../../PageHeader";
import { Button } from "../../Button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../Breadcrumb";
import { Heading } from "../../Heading";
const action = fn();
const meta: Meta<typeof PageHeader> = {
  title: "@alexgorbatchev/shadcn/components/layout/PageHeader",
  component: PageHeader,
  tags: ["autodocs", "test"],
  argTypes: {
    headingProps: { table: { type: { summary: 'Omit<ComponentProps<"h1">, "children">' } } },
    actions: { control: false },
    breadcrumbs: { control: false },
  },
  args: {
    title: "Projects",
    description: "Manage your team's work.",
    breadcrumbs: (
      <nav aria-label="Breadcrumb">
        <a href="#home">Home</a>
      </nav>
    ),
    actions: (
      <Button onClick={action}>
        <PlusIcon />
        New project
      </Button>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof PageHeader>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Projects", level: 1 })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "New project" }));
    await expect(action).toHaveBeenCalledOnce();
  },
};
function expectSharedCentre(title: HTMLElement, button: HTMLElement): Promise<void> {
  const titleBox = title.getBoundingClientRect();
  const lineHeight = Number.parseFloat(getComputedStyle(title).lineHeight);
  const buttonBox = button.getBoundingClientRect();
  return expect(Math.abs(titleBox.top + lineHeight / 2 - (buttonBox.top + buttonBox.height / 2))).toBeLessThanOrEqual(
    1,
  );
}

/** The action aligns with the title’s first line when they fit side by side. On narrow screens it moves below the description. */
export const TitleBesideTallerAction: Story = {
  globals: { density: "touch" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectSharedCentre(canvas.getByRole("heading", { level: 1 }), canvas.getByRole("button"));
  },
};

export const DisplayTitleBesideShorterAction: Story = {
  globals: { density: "compact" },
  args: { titleSize: "3xl" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectSharedCentre(canvas.getByRole("heading", { level: 1 }), canvas.getByRole("button"));
  },
};

export const TitleOnly: Story = {
  args: { description: undefined, breadcrumbs: undefined, actions: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Projects" })).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const WithEyebrow: Story = {
  args: { eyebrow: "ENGINE LIBRARY" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const eyebrow = canvas.getByText("ENGINE LIBRARY");
    const title = canvas.getByRole("heading", { name: "Projects", level: 1 });
    const description = canvas.getByText("Manage your team's work.");
    await expect(eyebrow).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    await expect(eyebrow.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await expect(title.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await expect(canvas.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
    // The eyebrow has a line of its own, so the action stays level with the title.
    await expectSharedCentre(title, canvas.getByRole("button", { name: "New project" }));
    await userEvent.click(canvas.getByRole("button", { name: "New project" }));
    await expect(action).toHaveBeenCalledOnce();
  },
};

export const NarrowWithLongAddress: Story = {
  globals: { theme: "light", density: "compact" },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  args: {
    eyebrow: <strong>ENGINE LIBRARY</strong>,
    actions: "https://music.example.com/a-very-long-server-address-without-spaces-for-the-collection-endpoint",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByRole("heading", { name: "Projects", level: 1 });
    await expect(canvas.getByText("ENGINE LIBRARY")).toBeVisible();
    await expect(
      canvas.getByText(
        "https://music.example.com/a-very-long-server-address-without-spaces-for-the-collection-endpoint",
      ),
    ).toBeVisible();
    const header = title.closest("header");
    await expect(header).not.toBeNull();
    await expect(header!.scrollWidth).toBeLessThanOrEqual(header!.clientWidth + 1);
    await expect(canvas.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  },
};

export const FocusableDisplayTitle: Story = {
  args: { titleSize: "3xl", headingProps: { tabIndex: -1, id: "page-title" } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByRole("heading", { name: "Projects", level: 1 });
    // The app can move focus to the title, and a display size makes it the page's own title.
    await expect(title).toHaveAttribute("id", "page-title");
    title.focus();
    await expect(title).toHaveFocus();
    await expect(Number.parseFloat(getComputedStyle(title).fontSize)).toBeGreaterThan(24);
  },
};

export const InlineBreadcrumbTitle: Story = {
  args: {
    title: undefined,
    breadcrumbs: (
      <Breadcrumb aria-label="Breadcrumb">
        <BreadcrumbList size="xl">
          <BreadcrumbItem>
            <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage render={<Heading level={1} size="xl" />}>workflows</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { name: "workflows", level: 1 });
    const projects = canvas.getByRole("link", { name: "Projects" });
    const button = canvas.getByRole("button", { name: "New project" });
    await expect(heading).toHaveAttribute("aria-current", "page");
    await expect(projects.getBoundingClientRect().top).toBe(heading.getBoundingClientRect().top);
    await expect(button.getBoundingClientRect().top).toBeLessThan(heading.getBoundingClientRect().bottom);
    await userEvent.click(button);
    await expect(action).toHaveBeenCalledOnce();
  },
};
