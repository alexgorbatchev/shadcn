import type { ReactElement } from "react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { LoadState, type ILoadStateProps } from "../../LoadState";
import { Skeleton } from "../../Skeleton";

const jobs = ["Nightly backup", "Rotate logs", "Sync calendar"];

function JobsLoadState(props: ILoadStateProps<readonly string[]>): ReactElement {
  return <LoadState {...props} />;
}

const meta: Meta<typeof JobsLoadState> = {
  title: "@alexgorbatchev/shadcn/components/feedback/LoadState",
  component: LoadState,
  tags: ["autodocs", "test"],
  args: {
    label: "jobs",
    children: (names) => (
      <ul aria-label="Jobs" className="text-sm">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    ),
  },
  render: (args) => <JobsLoadState {...args} />,
};
export default meta;
type Story = StoryObj<typeof JobsLoadState>;

export const Loading: Story = {
  args: { state: { data: undefined, error: null, isFetching: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status", { name: "Loading jobs" })).toBeVisible();
    await expect(canvas.queryByRole("list")).not.toBeInTheDocument();
  },
};

/** Skeletons shaped like the content keep the page from moving when it arrives. */
export const LoadingWithSkeletons: Story = {
  args: {
    state: { data: undefined, error: null, isFetching: true },
    loading: (
      <div role="status" aria-label="Loading jobs" className="flex flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-36" />
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("status", { name: "Loading jobs" })).toBeVisible();
    await expect(canvasElement.querySelector("[data-slot=spinner]")).toBeNull();
  },
};

export const Failed: Story = {
  args: { state: { data: undefined, error: new Error("connect ECONNREFUSED"), refetch: fn() } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // The internal message stays out of the page.
    await expect(canvas.getByRole("alert")).toHaveTextContent(/^Could not load jobsTry again$/);
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(args.state.refetch).toHaveBeenCalledOnce();
  },
};

export const FailedWithReason: Story = {
  args: {
    state: { data: undefined, error: new Error("Your session has ended. Sign in again.") },
    describeError: (error) => (error instanceof Error ? error.message : undefined),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      /^Could not load jobsYour session has ended\. Sign in again\.$/,
    );
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const Loaded: Story = {
  args: { state: { data: jobs, error: null } },
  play: async ({ canvasElement }) => {
    const items = within(canvasElement).getAllByRole("listitem");
    await expect(items.map((item) => item.textContent)).toEqual(["Nightly backup", "Rotate logs", "Sync calendar"]);
  },
};

/** What was loaded stays on screen when a refresh fails. */
export const RefreshFailed: Story = {
  args: { state: { data: jobs, error: new Error("timeout"), isFetching: true, refetch: fn() } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent(/^Could not refresh jobsTry again$/);
    await expect(canvas.getByRole("button", { name: "Try again" })).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};
