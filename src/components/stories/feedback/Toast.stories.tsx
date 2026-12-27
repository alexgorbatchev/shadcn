import {
  BellIcon,
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  DownloadIcon,
  InfoIcon,
  LoaderIcon,
  PlusIcon,
  Trash2Icon,
  TriangleAlertIcon,
  Undo2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import type { ComponentProps } from "react";
import { useRef, useState } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { DirectionProvider } from "../../DirectionProvider";
import {
  Toast,
  ToastContent,
  ToastFooter,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
  ToastPortal,
  ToastProvider,
  ToastToaster,
  ToastViewport,
  createToastManager,
  toast,
} from "../../Toast";
import { useToastManager } from "../../../hooks/useToastManager";

const meta: Meta<typeof Toast> = {
  title: "@alexgorbatchev/shadcn/components/feedback/Toast",
  component: Toast,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof Toast>;

export const InheritedDirection: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    return (
      <DirectionProvider direction="rtl">
        <ToastToaster toastManager={manager} timeout={0}>
          <ToastButton />
        </ToastToaster>
      </DirectionProvider>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Create toast" }));
    const title = await body.findByRole("heading", { name: "Saved" });
    await userEvent.keyboard("{F6}");
    const close = body.getByRole("button", { name: "Close toast" });
    await expect(getComputedStyle(title).direction).toBe("rtl");
    await expect(title.getBoundingClientRect().left).toBeGreaterThan(close.getBoundingClientRect().right);
    await userEvent.click(close);
    await waitFor(() => expect(body.queryByRole("heading", { name: "Saved" })).toBeNull());
  },
};

export const DirectionOverride: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    return (
      <DirectionProvider direction="rtl">
        <ToastProvider toastManager={manager} timeout={0}>
          <Button onClick={() => manager.add({ title: "Explicit direction" })}>
            <PlusIcon data-icon="inline-start" />
            Create toast
          </Button>
          <ToastPortal>
            <ToastViewport dir="ltr">
              <CallbackList />
            </ToastViewport>
          </ToastPortal>
        </ToastProvider>
      </DirectionProvider>
    );
  },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Create toast" }));
    const title = await body.findByRole("heading", { name: "Explicit direction" });
    await expect(getComputedStyle(title).direction).toBe("ltr");
    await userEvent.keyboard("{F6}");
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Explicit direction" })).toBeNull());
  },
};

export const Default: Story = {
  render: () => (
    <ToastToaster timeout={0}>
      <ToastButton />
    </ToastToaster>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Create toast" }));
    const title = await body.findByRole("heading", { name: "Saved" });
    await waitFor(() => expect(title).toBeVisible());
    await expect(body.getByText("Your changes are saved.")).toBeVisible();
    const icon = title
      .closest("[data-slot=toast]")!
      .querySelector("[data-slot=toast-icon] svg")!
      .getBoundingClientRect();
    const firstLine = title.getBoundingClientRect().top + parseFloat(getComputedStyle(title).lineHeight) / 2;
    await expect(Math.abs(icon.top + icon.height / 2 - firstLine)).toBeLessThan(1);
    await userEvent.keyboard("{F6}");
    await expect(body.getByRole("region", { name: "Notifications" })).toHaveFocus();
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Saved" })).toBeNull());
  },
};

const TOAST_TYPES = [
  { label: "Default", Icon: BellIcon },
  { label: "Success", Icon: CircleCheckIcon },
  { label: "Info", Icon: InfoIcon },
  { label: "Warning", Icon: TriangleAlertIcon },
  { label: "Error", Icon: CircleAlertIcon },
  { label: "Loading", Icon: LoaderIcon },
];

export const Types: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    return (
      <ToastToaster toastManager={manager} timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          {TOAST_TYPES.map(({ label, Icon }) => (
            <Button
              key={label}
              variant="outline"
              onClick={() =>
                manager.add({
                  title: `${label} notification`,
                  type: label === "Default" ? undefined : label.toLowerCase(),
                })
              }
            >
              <Icon data-icon="inline-start" />
              {label}
            </Button>
          ))}
        </div>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    for (const [label, iconCount] of [
      ["Default", 0],
      ["Success", 1],
      ["Info", 1],
      ["Warning", 1],
      ["Error", 1],
      ["Loading", 1],
    ] as const) {
      await userEvent.click(canvas.getByRole("button", { name: label }));
      const title = await body.findByRole("heading", { name: `${label} notification` });
      const notification = title.closest<HTMLElement>('[data-slot="toast"]')!;
      const icons = notification.querySelectorAll('[data-slot="toast-icon"] svg');
      await expect(icons).toHaveLength(iconCount);
      if (iconCount) {
        await waitFor(() => {
          const icon = icons[0]!.getBoundingClientRect();
          const line = title.getBoundingClientRect().top + parseFloat(getComputedStyle(title).lineHeight) / 2;
          expect(Math.abs(icon.top + icon.height / 2 - line)).toBeLessThan(1);
        });
      }
      await userEvent.keyboard("{F6}");
      await userEvent.click(within(notification).getByRole("button", { name: "Close toast" }));
      await waitFor(() => expect(title).not.toBeInTheDocument());
    }
  },
};

export const UpdateInPlace: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    const [id, setId] = useState<string>();
    return (
      <ToastToaster toastManager={manager} timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          <Button
            onClick={() => setId(manager.add({ id: "export-progress", title: "Preparing export", type: "loading" }))}
          >
            <DownloadIcon data-icon="inline-start" />
            Start export
          </Button>
          <Button
            variant="outline"
            disabled={!id}
            onClick={() =>
              id &&
              manager.update(id, (previous) => ({
                title: "Export ready",
                description: `${previous.title}: report.csv`,
                type: "success",
              }))
            }
          >
            <CheckIcon data-icon="inline-start" />
            Complete export
          </Button>
          <Button
            variant="outline"
            disabled={!id}
            onClick={() => manager.add({ id, title: "Export downloaded", description: "report.csv", type: "info" })}
          >
            <DownloadIcon data-icon="inline-start" />
            Download export
          </Button>
        </div>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await expect(canvas.getByRole("button", { name: "Complete export" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Start export" }));
    const original = (await body.findByRole("heading", { name: "Preparing export" })).closest('[data-slot="toast"]');
    await userEvent.click(canvas.getByRole("button", { name: "Complete export" }));
    await expect((await body.findByRole("heading", { name: "Export ready" })).closest('[data-slot="toast"]')).toBe(
      original,
    );
    await waitFor(() => expect(body.getByText("Preparing export: report.csv")).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Download export" }));
    await expect((await body.findByRole("heading", { name: "Export downloaded" })).closest('[data-slot="toast"]')).toBe(
      original,
    );
    await expect(body.getAllByRole("dialog")).toHaveLength(1);
    await userEvent.keyboard("{F6}");
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(original).not.toBeInTheDocument());
  },
};

export const Lifecycle: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    const [events, setEvents] = useState<string[]>([]);
    const attempt = useRef(0);
    return (
      <ToastToaster toastManager={manager}>
        <div className="flex flex-col items-start gap-control-gap">
          <Button
            onClick={() => {
              const currentAttempt = ++attempt.current;
              const record = (event: string) => {
                if (attempt.current === currentAttempt) setEvents((previous) => [...previous, event]);
              };
              setEvents([]);
              manager.add({
                title: "Temporary notification",
                timeout: 800,
                onClose: () => record("Closed"),
                onRemove: () => record("Removed"),
              });
            }}
          >
            <PlusIcon data-icon="inline-start" />
            Create temporary notification
          </Button>
          <output aria-label="Lifecycle events" className="text-sm text-muted-foreground">
            Lifecycle events: {events.join(", ") || "Waiting"}
          </output>
        </div>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Create temporary notification" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Temporary notification" })).toBeVisible());
    await waitFor(() => expect(canvas.getByLabelText("Lifecycle events")).toHaveTextContent("Closed, Removed"), {
      timeout: 5000,
    });
    await expect(body.queryByRole("heading", { name: "Temporary notification" })).toBeNull();
  },
};

export const Limit: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    return (
      <ToastToaster toastManager={manager} timeout={0} limit={2}>
        <Button
          onClick={() => {
            for (const title of ["First notification", "Second notification", "Latest notification"])
              manager.add({ title });
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Create limited stack
        </Button>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Create limited stack" }));
    const first = (await body.findByRole("heading", { name: "First notification", hidden: true })).closest<HTMLElement>(
      '[data-slot="toast"]',
    )!;
    await waitFor(() => expect(first).toHaveAttribute("inert"));
    await waitFor(() => expect(getComputedStyle(first).opacity).toBe("0"));
    const latest = (await body.findByRole("heading", { name: "Latest notification" })).closest<HTMLElement>(
      '[data-slot="toast"]',
    )!;
    await userEvent.keyboard("{F6}");
    await userEvent.click(within(latest).getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(latest).not.toBeInTheDocument());
    await waitFor(() => expect(first).not.toHaveAttribute("inert"));
    await waitFor(() => expect(getComputedStyle(first).opacity).toBe("1"));
    for (const title of ["Second notification", "First notification"]) {
      const notification = body.getByRole("heading", { name: title }).closest<HTMLElement>('[data-slot="toast"]')!;
      await userEvent.hover(notification);
      await userEvent.click(within(notification).getByRole("button", { name: "Close toast" }));
      await waitFor(() => expect(notification).not.toBeInTheDocument());
    }
  },
};
function ToastButton() {
  const manager = useToastManager();
  return (
    <Button onClick={() => manager.add({ title: "Saved", description: "Your changes are saved.", type: "success" })}>
      <PlusIcon data-icon="inline-start" />
      Create toast
    </Button>
  );
}

export const Action: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    const [result, setResult] = useState<string>();
    return (
      <ToastToaster toastManager={manager} timeout={0}>
        <div className="flex flex-col items-start gap-control-gap">
          <Button
            onClick={() => {
              setResult("Deleted");
              const id = manager.add({
                title: "File deleted",
                type: "warning",
                actionProps: {
                  children: (
                    <>
                      <Undo2Icon aria-hidden="true" data-icon="inline-start" />
                      <span>Undo</span>
                    </>
                  ),
                  onClick: () => {
                    setResult("Restored");
                    manager.close(id);
                  },
                },
              });
            }}
          >
            <Trash2Icon data-icon="inline-start" />
            Delete file
          </Button>
          <output aria-label="Result" className="text-sm text-muted-foreground empty:hidden">
            {result}
          </output>
        </div>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Delete file" }));
    await userEvent.click(await body.findByRole("button", { name: "Undo" }));
    await expect(canvas.getByLabelText("Result")).toHaveTextContent("Restored");
    await waitFor(() => expect(body.queryByRole("heading", { name: "File deleted" })).toBeNull());
    await userEvent.click(canvas.getByRole("button", { name: "Delete file" }));
    await expect(canvas.getByLabelText("Result")).toHaveTextContent("Deleted");
    await waitFor(() => expect(body.getByRole("heading", { name: "File deleted" })).toBeVisible());
    await userEvent.keyboard("{F6}");
    await userEvent.click(await body.findByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "File deleted" })).toBeNull());
  },
};

export const CompactStack: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    return (
      <ToastToaster toastManager={manager} density="compact" timeout={0}>
        <Button
          onClick={() => {
            manager.add({ title: "First", description: "First notification", type: "info" });
            manager.add({ title: "Second", description: "Second notification", type: "error" });
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Create stack
        </Button>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Create stack" }));
    const first = (await body.findByRole("heading", { name: "First" })).closest<HTMLElement>('[data-slot="toast"]');
    const second = (await body.findByRole("heading", { name: "Second" })).closest<HTMLElement>('[data-slot="toast"]');
    await waitFor(() =>
      expect(first?.getBoundingClientRect().bottom).toBeLessThanOrEqual(second?.getBoundingClientRect().top ?? 0),
    );
    await expect(second?.querySelector('[data-slot="toast-close"]')?.getBoundingClientRect().height).toBe(16);
    await userEvent.hover(second ?? canvasElement);
    await userEvent.click(within(second ?? canvasElement).getByRole("button", { name: "Close toast" }));
    await userEvent.hover(first ?? canvasElement);
    await userEvent.click(within(first ?? canvasElement).getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "First" })).toBeNull());
  },
};

export const StateCallbacks: Story = {
  args: { className: fn(() => "font-normal") },
  render: function Render(args) {
    const [manager] = useState(() => createToastManager());
    return (
      <ToastProvider toastManager={manager} timeout={0}>
        <Button onClick={() => manager.add({ title: "Callback toast", type: "info" })}>
          <PlusIcon data-icon="inline-start" />
          Create toast
        </Button>
        <ToastPortal>
          <ToastViewport>
            <CallbackList className={args.className} />
          </ToastViewport>
        </ToastPortal>
      </ToastProvider>
    );
  },
  play: async ({ canvasElement, args }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Create toast" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Callback toast" })).toBeVisible());
    await expect(args.className).toHaveBeenCalledWith(expect.objectContaining({ type: "info" }));
    await userEvent.click(body.getByRole("button", { name: "Acknowledge" }));
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Callback toast" })).toBeNull());
  },
};
function CallbackList({ className }: Pick<ComponentProps<typeof Toast>, "className">) {
  const { toasts } = useToastManager();
  return (
    <>
      {toasts.map((item) => (
        <Toast key={item.id} toast={item} className={className}>
          <ToastContent className={() => "font-normal"}>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <ToastTitle className={() => "font-normal"} />
              <ToastDescription className={() => "font-normal"}>Read this notification.</ToastDescription>
            </div>
            <ToastClose className={() => "font-normal"} />
          </ToastContent>
          <ToastFooter>
            <ToastAction className={() => "font-normal"}>
              <CheckIcon data-icon="inline-start" />
              Acknowledge
            </ToastAction>
          </ToastFooter>
        </Toast>
      ))}
    </>
  );
}

function UploadToast() {
  const [manager] = useState(() => createToastManager());
  const [upload] = useState(() => Promise.withResolvers<string>());
  return (
    <ToastToaster toastManager={manager} timeout={0}>
      <div className="flex flex-wrap gap-control-gap">
        <Button
          onClick={() => {
            void manager
              .promise(upload.promise, {
                loading: { title: "Uploading" },
                success: (name) => ({ title: `Uploaded ${name}` }),
                error: { title: "Upload failed" },
              })
              .catch(() => undefined);
          }}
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
    </ToastToaster>
  );
}

export const PromiseSuccess: Story = {
  render: () => <UploadToast />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Start upload" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Uploading" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Complete upload" }));
    await expect(await body.findByRole("heading", { name: "Uploaded report.csv" })).toBeVisible();
    await userEvent.keyboard("{F6}");
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Uploaded report.csv" })).toBeNull());
  },
};
export const PromiseError: Story = {
  render: () => <UploadToast />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Start upload" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Uploading" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Fail upload" }));
    await expect(await body.findByRole("heading", { name: "Upload failed" })).toBeVisible();
    await userEvent.keyboard("{F6}");
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Upload failed" })).toBeNull());
  },
};

export const Imperative: Story = {
  render: function Render() {
    const [status, setStatus] = useState("");
    return (
      <ToastToaster timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          <Button
            onClick={() => {
              const id = toast.loading("Syncing", { description: "Checking remote changes." });
              setStatus(id);
            }}
          >
            <LoaderIcon data-icon="inline-start" />
            Start sync
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              if (status) {
                toast.update(status, { title: "Synced", description: "All items are up to date.", type: "success" });
              }
            }}
          >
            <CheckIcon data-icon="inline-start" />
            Finish sync
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              toast.info("Notice", { description: "Background job queued." });
              toast.warning("Disk space low");
              toast.error("Sync failed", { description: "Check network connection." });
            }}
          >
            <InfoIcon data-icon="inline-start" />
            Show statuses
          </Button>
          <Button variant="outline" onClick={() => toast.dismiss()}>
            <XIcon data-icon="inline-start" />
            Dismiss all
          </Button>
        </div>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Start sync" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Syncing" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Finish sync" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Synced" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Show statuses" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Sync failed" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss all" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Sync failed" })).toBeNull());
  },
};

export const FooterActions: Story = {
  render: function Render() {
    const [outcome, setOutcome] = useState("");
    return (
      <ToastToaster position="bottom-left" closeButton={false} limit={3} timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          <Button
            onClick={() => {
              toast("Archived Cross-box project selection · deleted permanently on Jan 26, 2027", {
                action: {
                  label: (
                    <>
                      <Undo2Icon data-icon="inline-start" aria-hidden="true" />
                      Undo
                    </>
                  ),
                  onClick: () => setOutcome("Undone"),
                },
              });
              toast.success("Project archived", {
                description: "It will be permanently deleted in 30 days unless you restore it.",
                closeButton: true,
                cancel: {
                  label: "View archive",
                  onClick: () => setOutcome("Viewed"),
                },
                action: {
                  label: (
                    <>
                      <Undo2Icon data-icon="inline-start" aria-hidden="true" />
                      Restore
                    </>
                  ),
                  onClick: () => setOutcome("Restored"),
                },
              });
            }}
          >
            <Trash2Icon data-icon="inline-start" />
            Archive pages
          </Button>
          <output aria-label="Action outcome" className="text-sm text-muted-foreground empty:hidden">
            {outcome}
          </output>
        </div>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Archive pages" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Project archived" })).toBeVisible());
    await userEvent.keyboard("{F6}");
    await expect(body.getByRole("button", { name: "Close toast" })).toBeVisible();
    await userEvent.click(body.getByRole("button", { name: "View archive" }));
    await expect(canvas.getByLabelText("Action outcome")).toHaveTextContent("Viewed");
    await waitFor(() => expect(body.queryByRole("heading", { name: "Project archived" })).toBeNull());
    await expect(body.queryByRole("button", { name: "Close toast" })).toBeNull();
    await userEvent.click(body.getByRole("button", { name: "Undo" }));
    await expect(canvas.getByLabelText("Action outcome")).toHaveTextContent("Undone");
    await waitFor(() =>
      expect(body.queryByRole("heading", { name: /Archived Cross-box project selection/ })).toBeNull(),
    );
  },
};

export const SilentRegion: Story = {
  render: function Render() {
    const [manager] = useState(() => createToastManager());
    return (
      <ToastToaster
        toastManager={manager}
        live={false}
        label="Notifications"
        position="top-left"
        offset={{ left: 24, top: 24 }}
        mobileOffset={16}
        timeout={0}
      >
        <Button onClick={() => manager.add({ title: "Silent update" })}>
          <BellIcon data-icon="inline-start" />
          Show silent toast
        </Button>
      </ToastToaster>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Show silent toast" }));
    await waitFor(() => expect(body.getByRole("heading", { name: "Silent update" })).toBeVisible());
    const region = body.getByRole("region", { name: "Notifications" });
    await expect(region).toHaveAttribute("data-position", "top-left");
    await expect(region).not.toHaveAttribute("aria-live");
    await expect(region).not.toHaveAttribute("aria-atomic");
    await expect(region).not.toHaveAttribute("aria-relevant");
    await userEvent.keyboard("{F6}");
    await userEvent.click(body.getByRole("button", { name: "Close toast" }));
    await waitFor(() => expect(body.queryByRole("heading", { name: "Silent update" })).toBeNull());
  },
};
