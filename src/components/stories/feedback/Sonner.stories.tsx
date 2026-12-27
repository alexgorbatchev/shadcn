import {
  ArchiveIcon,
  CheckIcon,
  DownloadIcon,
  ExternalLinkIcon,
  PlusIcon,
  ShieldCheckIcon,
  Trash2Icon,
  Undo2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useRef, useState } from "react";
import { Button } from "../../Button";
import { Sonner, toast } from "../../sonner/Sonner";
import { DirectionProvider } from "../../DirectionProvider";
import { Item, ItemContent, ItemTitle, ItemDescription, ItemActions } from "../../Item";

// Sonner captures a pointer for swiping. Firefox rejects synthetic pointer IDs.
// Exercise notification actions by keyboard here and with a real pointer in the native suite.
async function activateToastButton(button: HTMLElement): Promise<void> {
  button.focus();
  await expect(button).toHaveFocus();
  await userEvent.keyboard("{Enter}");
}

const undoLabel = (
  <>
    <Undo2Icon aria-hidden="true" data-icon="inline-start" />
    <span>Undo</span>
  </>
);

const meta: Meta<typeof Sonner> = {
  title: "@alexgorbatchev/shadcn/components/feedback/Sonner",
  component: Sonner,
  tags: ["autodocs", "test"],
  args: { id: "sonner-story", closeButton: true, duration: Infinity },
  render: function Render(args) {
    const [result, setResult] = useState<string>();
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} />
        <Button
          onClick={() => {
            setResult("Saved");
            toast.success("Saved", {
              toasterId: args.id,
              description: "Your changes are saved.",
              action: { label: undoLabel, onClick: () => setResult("Undone") },
            });
          }}
        >
          <CheckIcon data-icon="inline-start" />
          Save changes
        </Button>
        <output aria-label="Result" className="text-sm text-muted-foreground empty:hidden">
          {result}
        </output>
      </div>
    );
  },
};
export default meta;
type Story = StoryObj<typeof Sonner>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(canvas.getByText("Your changes are saved.")).toBeVisible());
    const title = canvas.getByText("Saved", { selector: "[data-title]" });
    const icon = title.closest("[data-sonner-toast]")!.querySelector("[data-icon] svg")!.getBoundingClientRect();
    const firstLine = title.getBoundingClientRect().top + parseFloat(getComputedStyle(title).lineHeight) / 2;
    await expect(Math.abs(icon.top + icon.height / 2 - firstLine)).toBeLessThan(1);
    const close = canvas.getByRole("button", { name: "Close toast" });
    await expect(close).toBeEnabled();
    await waitFor(() => expect(getComputedStyle(close).opacity).toBe("1"));
    await expect(parseFloat(getComputedStyle(close, "::before").width)).toBeGreaterThanOrEqual(44);
    await activateToastButton(canvas.getByRole("button", { name: "Undo" }));
    await expect(canvas.getByLabelText("Result")).toHaveTextContent("Undone");
    await waitFor(() => expect(canvas.queryByText("Your changes are saved.")).toBeNull());
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(canvas.getByLabelText("Result")).toHaveTextContent("Saved");
    await activateToastButton(await canvas.findByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Your changes are saved.")).toBeNull());
  },
};
export const Compact: Story = {
  ...Default,
  args: { density: "compact" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: "Undo" })).toBeVisible());
    await expect(canvas.getByRole("button", { name: "Undo" }).getBoundingClientRect().height).toBe(18);
    await activateToastButton(canvas.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Your changes are saved.")).toBeNull());
  },
};
export const Variants: Story = {
  render: (args) => (
    <>
      <Sonner {...args} />
      <div className="flex flex-wrap gap-control-gap">
        <Button
          onClick={() => {
            toast.info("Information", { toasterId: args.id });
            toast.warning("Warning", { toasterId: args.id });
            toast.error("Error", { toasterId: args.id });
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Create notifications
        </Button>
        <Button variant="outline" onClick={() => toast.dismiss()}>
          <XIcon data-icon="inline-start" />
          Dismiss notifications
        </Button>
      </div>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Create notifications" }));
    await waitFor(() => expect(canvas.getByText("Information")).toBeVisible());
    await expect(canvas.getByText("Warning")).toBeVisible();
    await expect(canvas.getByText("Error")).toBeVisible();
    const first = canvas.getByText("Information").closest("[data-sonner-toast]");
    const title = canvas.getByText("Error");
    const last = title.closest("[data-sonner-toast]");
    await waitFor(() => {
      const icon = last!.querySelector("[data-icon] svg")!.getBoundingClientRect();
      const line = title.getBoundingClientRect().top + parseFloat(getComputedStyle(title).lineHeight) / 2;
      expect(Math.abs(icon.top + icon.height / 2 - line)).toBeLessThan(1);
    });
    await expect(first?.getBoundingClientRect().height).toBe(last?.getBoundingClientRect().height);
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss notifications" }));
    await waitFor(() => expect(canvas.queryByText("Error")).toBeNull());
  },
};

export const PromiseSuccess: Story = {
  render: function Render(args) {
    const [upload] = useState(() => Promise.withResolvers<string>());
    return (
      <>
        <Sonner {...args} />
        <div className="flex flex-wrap gap-control-gap">
          <Button
            onClick={() =>
              toast.promise(upload.promise, {
                toasterId: args.id,
                loading: "Uploading",
                success: (name) => `Uploaded ${name}`,
                error: "Upload failed",
              })
            }
          >
            <UploadIcon data-icon="inline-start" />
            Start upload
          </Button>
          <Button variant="outline" onClick={() => upload.resolve("report.csv")}>
            <CheckIcon data-icon="inline-start" />
            Complete upload
          </Button>
          <Button variant="outline" onClick={() => upload.reject(new Error("Upload failed"))}>
            <XIcon data-icon="inline-start" />
            Fail upload
          </Button>
        </div>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Start upload" }));
    await waitFor(() => expect(canvas.getByText("Uploading")).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Complete upload" }));
    await expect(await canvas.findByText("Uploaded report.csv")).toBeVisible();
    await activateToastButton(canvas.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Uploaded report.csv")).toBeNull());
  },
};

export const PromiseError: Story = {
  ...PromiseSuccess,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Start upload" }));
    await waitFor(() => expect(canvas.getByText("Uploading")).toBeVisible());
    await expect(canvas.queryByRole("button", { name: "Close toast" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Fail upload" }));
    await waitFor(() => expect(canvas.getByText("Upload failed")).toBeVisible());
    await activateToastButton(canvas.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Upload failed")).toBeNull());
  },
};

export const Cancel: Story = {
  render: function Render(args) {
    const [result, setResult] = useState<string>();
    const dismissRequest = () => setResult("Request dismissed. Report kept.");
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} />
        <Button
          onClick={() => {
            setResult(undefined);
            toast("Report deletion requested", {
              toasterId: args.id,
              description: "Closing this notice keeps the report.",
              cancel: {
                label: (
                  <>
                    <ShieldCheckIcon aria-hidden="true" data-icon="inline-start" />
                    <span>Keep report</span>
                  </>
                ),
                onClick: () => setResult("Report kept"),
              },
              onDismiss: dismissRequest,
              onAutoClose: dismissRequest,
            });
          }}
        >
          <Trash2Icon data-icon="inline-start" />
          Request deletion
        </Button>
        <output aria-label="Deletion result" className="text-sm text-muted-foreground empty:hidden">
          {result}
        </output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Request deletion" });
    const result = canvas.getByLabelText("Deletion result");
    await userEvent.click(trigger);
    const request = await canvas.findByText("Report deletion requested");
    const description = canvas.getByText("Closing this notice keeps the report.");
    await waitFor(() => expect(description).toBeVisible());
    await activateToastButton(await canvas.findByRole("button", { name: "Keep report" }));
    await expect(result).toHaveTextContent("Report kept");
    await waitFor(() => expect(request).not.toBeInTheDocument());
    await userEvent.click(trigger);
    await expect(result).toBeEmptyDOMElement();
    await activateToastButton(await canvas.findByRole("button", { name: "Close toast" }));
    await expect(result).toHaveTextContent("Request dismissed. Report kept.");
    await waitFor(() => expect(canvas.queryByText("Report deletion requested")).toBeNull());
  },
};

export const UpdateInPlace: Story = {
  render: function Render(args) {
    const [uploadId, setUploadId] = useState<string | number>();
    return (
      <div className="flex flex-wrap gap-control-gap">
        <Sonner {...args} />
        <Button onClick={() => setUploadId(toast.loading("Uploading report", { toasterId: args.id }))}>
          <UploadIcon data-icon="inline-start" />
          Start upload
        </Button>
        <Button
          disabled={uploadId === undefined}
          onClick={() =>
            toast.success("Uploaded report.csv", {
              id: uploadId,
              toasterId: args.id,
            })
          }
        >
          <CheckIcon data-icon="inline-start" />
          Complete upload
        </Button>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Complete upload" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Start upload" }));
    const loading = await canvas.findByText("Uploading report");
    await waitFor(() => expect(loading).toBeVisible());
    const notification = loading.closest("[data-sonner-toast]");
    await userEvent.click(canvas.getByRole("button", { name: "Complete upload" }));
    const completed = await canvas.findByText("Uploaded report.csv");
    await waitFor(() => expect(completed).toBeVisible());
    await expect(completed.closest("[data-sonner-toast]")).toBe(notification);
    await expect(canvas.queryByText("Uploading report")).toBeNull();
    await activateToastButton(canvas.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Uploaded report.csv")).toBeNull());
  },
};

export const RightToLeft: Story = {
  ...Default,
  args: { dir: "rtl", toastOptions: { classNames: { title: "font-semibold" } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    const description = await canvas.findByText("Your changes are saved.");
    await expect(getComputedStyle(description).direction).toBe("rtl");
    await activateToastButton(canvas.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Your changes are saved.")).toBeNull());
  },
};

export const InheritedDirection: Story = {
  ...RightToLeft,
  args: { dir: undefined },
  decorators: [
    (StoryComponent) => (
      <DirectionProvider direction="rtl">
        <StoryComponent />
      </DirectionProvider>
    ),
  ],
};

export const CollapsedStack: Story = {
  args: { expand: false },
  render: (args) => (
    <div className="flex flex-wrap gap-control-gap">
      <Sonner {...args} />
      <Button
        onClick={() => {
          toast("First notification", { toasterId: args.id });
          toast("Second notification", { toasterId: args.id });
          toast("Latest notification", { toasterId: args.id });
        }}
      >
        <PlusIcon data-icon="inline-start" />
        Create stack
      </Button>
      <Button variant="outline" onClick={() => toast.dismiss()}>
        <XIcon data-icon="inline-start" />
        Dismiss stack
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Create stack" }));
    const first = await canvas.findByText("First notification");
    const latest = await canvas.findByText("Latest notification");
    const firstToast = first.closest<HTMLElement>("[data-sonner-toast]");
    const latestToast = latest.closest<HTMLElement>("[data-sonner-toast]");
    await waitFor(() => expect(getComputedStyle(first.parentElement!).opacity).toBe("0"));
    await waitFor(() =>
      expect(firstToast?.getBoundingClientRect().width).toBe(latestToast?.getBoundingClientRect().width),
    );
    await userEvent.hover(latest);
    await waitFor(() => expect(getComputedStyle(first.parentElement!).opacity).toBe("1"));
    await waitFor(() =>
      expect(firstToast?.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        latestToast?.getBoundingClientRect().top ?? 0,
      ),
    );
    await userEvent.unhover(latest);
    await waitFor(() => expect(getComputedStyle(first.parentElement!).opacity).toBe("0"));
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss stack" }));
    await waitFor(() => expect(canvas.queryByText("Latest notification")).toBeNull());
  },
};

export const AutoDismiss: Story = {
  args: { duration: 1000 },
  render: function Render(args) {
    const [autoClosedId, setAutoClosedId] = useState<string | number>();
    const [dismissedId, setDismissedId] = useState<string | number>();
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} />
        <Button
          onClick={() => {
            setAutoClosedId(undefined);
            setDismissedId(undefined);
            toast("Callback notification", {
              id: "callback-notification",
              toasterId: args.id,
              onAutoClose: (notification) => setAutoClosedId(notification.id),
              onDismiss: (notification) => setDismissedId(notification.id),
            });
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Create notification
        </Button>
        <div className="flex flex-col gap-1 text-sm wrap-anywhere text-muted-foreground">
          <p>
            Automatic close: <output aria-label="Automatic close result">{autoClosedId ?? "None"}</output>
          </p>
          <p>
            Manual dismissal: <output aria-label="Dismiss result">{dismissedId ?? "None"}</output>
          </p>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Create notification" }));
    await waitFor(() => expect(canvas.getByText("Callback notification")).toBeVisible());
    await waitFor(
      () => expect(canvas.getByLabelText("Automatic close result")).toHaveTextContent("callback-notification"),
      { timeout: 3000 },
    );
    await expect(canvas.getByLabelText("Dismiss result")).toHaveTextContent("None");
    await waitFor(() => expect(canvas.queryByText("Callback notification")).toBeNull());
  },
};

export const ManualDismiss: Story = {
  ...AutoDismiss,
  args: { duration: Infinity },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Create notification" }));
    await activateToastButton(await canvas.findByRole("button", { name: "Close toast" }));
    await expect(canvas.getByLabelText("Dismiss result")).toHaveTextContent("callback-notification");
    await expect(canvas.getByLabelText("Automatic close result")).toHaveTextContent("None");
    await waitFor(() => expect(canvas.queryByText("Callback notification")).toBeNull());
  },
};

export const CustomContent: Story = {
  render: function Render(args) {
    const [isReportOpen, setReportOpen] = useState(false);
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} />
        <Button
          onClick={() => {
            setReportOpen(false);
            toast.custom(
              (id) => (
                <Item size="xs">
                  <ItemContent>
                    <ItemTitle>Export ready</ItemTitle>
                    <ItemDescription>report.csv</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setReportOpen(true);
                        toast.dismiss(id);
                      }}
                    >
                      <ExternalLinkIcon data-icon="inline-start" />
                      Open report
                    </Button>
                  </ItemActions>
                </Item>
              ),
              { toasterId: args.id },
            );
          }}
        >
          <DownloadIcon data-icon="inline-start" />
          Export report
        </Button>
        <output aria-label="Report result" className="text-sm text-muted-foreground">
          {isReportOpen ? "Report opened" : "Report closed"}
        </output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Export report" }));
    await waitFor(() => expect(canvas.getByText("Export ready")).toBeVisible());
    await expect(canvas.getByText("report.csv")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Close toast" })).toBeNull();
    await activateToastButton(canvas.getByRole("button", { name: "Open report" }));
    await expect(canvas.getByLabelText("Report result")).toHaveTextContent("Report opened");
    await waitFor(() => expect(canvas.queryByText("Export ready")).toBeNull());
  },
};

export const PauseOnHover: Story = {
  render: function Render(args) {
    const [isUploadClosed, setUploadClosed] = useState<boolean>();
    const [isBackgroundClosed, setBackgroundClosed] = useState<boolean>();
    const attempt = useRef(0);
    const uploadHost = `${args.id}-uploads`;
    const backgroundHost = `${args.id}-background`;
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} id={uploadHost} position="bottom-right" containerAriaLabel="Upload notifications" />
        <Sonner {...args} id={backgroundHost} position="top-left" containerAriaLabel="Background notifications" />
        <Button
          onClick={() => {
            const currentAttempt = ++attempt.current;
            const closeUpload = () => {
              if (attempt.current === currentAttempt) setUploadClosed(true);
            };
            const closeBackground = () => {
              if (attempt.current === currentAttempt) setBackgroundClosed(true);
            };
            setUploadClosed(false);
            setBackgroundClosed(false);
            toast("Upload saved", {
              toasterId: uploadHost,
              duration: 500,
              onAutoClose: closeUpload,
              onDismiss: closeUpload,
            });
            toast("Background job complete", {
              toasterId: backgroundHost,
              duration: 1000,
              onAutoClose: closeBackground,
              onDismiss: closeBackground,
            });
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Create notifications
        </Button>
        {isUploadClosed !== undefined && (
          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <output aria-label="Upload close result">{isUploadClosed ? "Upload closed" : "Upload open"}</output>
            <output aria-label="Background close result">
              {isBackgroundClosed ? "Background closed" : "Background open"}
            </output>
          </div>
        )}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Create notifications" }));
    const upload = await canvas.findByText("Upload saved");
    await userEvent.hover(upload);
    await waitFor(
      () => expect(canvas.getByLabelText("Background close result")).toHaveTextContent("Background closed"),
      { timeout: 3000 },
    );
    await expect(canvas.getByLabelText("Upload close result")).toHaveTextContent("Upload open");
    await expect(upload).toBeVisible();
    await waitFor(() => expect(canvas.queryByText("Background job complete")).toBeNull());
    await userEvent.unhover(upload);
    await waitFor(() => expect(canvas.getByLabelText("Upload close result")).toHaveTextContent("Upload closed"), {
      timeout: 3000,
    });
    await waitFor(() => expect(canvas.queryByText("Upload saved")).toBeNull());
  },
};

export const AnnouncedByApplication: Story = {
  args: { live: false },
  render: function Render(args) {
    const [announcement, setAnnouncement] = useState("");
    return (
      <div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} />
        <Button
          onClick={() => {
            toast("Archived Pricing", {
              toasterId: args.id,
              action: { label: undoLabel, onClick: () => setAnnouncement("Restored Pricing.") },
            });
            setAnnouncement("Archived Pricing. Undo is in Notifications.");
          }}
        >
          <ArchiveIcon data-icon="inline-start" />
          Archive page
        </Button>
        <div
          aria-live="polite"
          data-testid="application-announcer"
          className="text-sm text-muted-foreground empty:-mt-control-gap"
        >
          {announcement}
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Archive page" }));
    await waitFor(() => expect(canvas.getByText("Archived Pricing")).toBeVisible());
    const section = canvas.getByText("Archived Pricing").closest("section");
    await expect(section).not.toHaveAttribute("aria-live");
    await expect(canvas.getByTestId("application-announcer")).toHaveTextContent(
      "Archived Pricing. Undo is in Notifications.",
    );
    await activateToastButton(canvas.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(canvas.queryByText("Archived Pricing")).toBeNull());
  },
};
