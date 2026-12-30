import { Undo2Icon } from "lucide-react";
import { useState } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { commands, page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Button } from "../Button";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "../Drawer";
import { ToastToaster, createToastManager, toast } from "../Toast";
import { DensityProvider } from "../DensityProvider";
import { DirectionProvider } from "../DirectionProvider";
import "../../../.storybook/preview.css";

test.each(["ltr", "rtl"] as const)("open Toast stack follows density in %s", async (direction) => {
  await page.viewport(390, 760);
  const manager = createToastManager();
  function Example() {
    const [compact, setCompact] = useState(true);
    return (
      <DensityProvider density={compact ? "compact" : "comfortable"}>
        <DirectionProvider direction={direction}>
          <ToastToaster toastManager={manager} timeout={0}>
            <Button
              onClick={() => {
                manager.add({ title: "First density toast" });
                manager.add({ title: "Latest density toast" });
              }}
            >
              Create stack
            </Button>
            <Button onClick={() => setCompact((value) => !value)}>Change density</Button>
          </ToastToaster>
        </DirectionProvider>
      </DensityProvider>
    );
  }
  const screen = await render(<Example />);
  await screen.getByRole("button", { name: "Create stack" }).click();
  const first = screen
    .getByRole("heading", { name: "First density toast" })
    .element()
    .closest<HTMLElement>('[data-slot="toast"]')!;
  const latest = screen
    .getByRole("heading", { name: "Latest density toast" })
    .element()
    .closest<HTMLElement>('[data-slot="toast"]')!;
  await expect.poll(() => latest.getBoundingClientRect().height).toBe(36);
  await screen.getByRole("button", { name: "Change density" }).click();
  for (const notification of [first, latest]) {
    await expect.poll(() => notification.getBoundingClientRect().height).toBe(52);
    expect(notification.isConnected).toBe(true);
    expect(getComputedStyle(notification).direction).toBe(direction);
    expect(notification.getBoundingClientRect().left).toBeGreaterThanOrEqual(16);
    expect(notification.getBoundingClientRect().right).toBeLessThanOrEqual(374);
  }
  await expect.poll(() => latest.getBoundingClientRect().top - first.getBoundingClientRect().bottom).toBeGreaterThan(0);
  await screen.getByRole("button", { name: "Change density" }).click();
  await expect.poll(() => first.getBoundingClientRect().height).toBe(36);
  await expect.poll(() => latest.getBoundingClientRect().height).toBe(36);
  manager.close();
  await expect.element(screen.getByRole("heading", { name: "Latest density toast" })).not.toBeInTheDocument();
});

test("a Toast shows above an open Drawer and closes without closing it", async () => {
  await page.viewport(390, 760);
  const manager = createToastManager();
  const screen = await render(
    <ToastToaster toastManager={manager} timeout={0} closeButton>
      <Drawer>
        <DrawerTrigger>Open plan</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Plan</DrawerTitle>
          <div style={{ height: 600 }}>
            <Button onClick={() => manager.add({ title: "Could not save" })}>Save</Button>
          </div>
        </DrawerContent>
      </Drawer>
    </ToastToaster>,
  );
  await screen.getByRole("button", { name: "Open plan" }).click();
  await screen.getByRole("button", { name: "Save" }).click();
  const title = page.getByText("Could not save");
  await expect.element(title).toBeVisible();
  const notification = title.element().closest<HTMLElement>('[data-slot="toast"]')!;
  await expect
    .poll(() => {
      const bounds = notification.getBoundingClientRect();
      return notification.contains(
        document.elementFromPoint(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2),
      );
    })
    .toBe(true);
  await userEvent.click(notification.querySelector('[data-slot="toast-close"]')!);
  await expect.element(title).not.toBeInTheDocument();
  await expect.element(screen.getByRole("dialog", { name: "Plan" })).toBeVisible();
});

test("high-priority Toast supports native keyboard entry and dismissal", async () => {
  const manager = createToastManager();
  const screen = await render(
    <ToastToaster toastManager={manager} timeout={0}>
      <Button
        onClick={() =>
          manager.add({
            title: "Connection lost",
            description: "Reconnect to continue.",
            priority: "high",
            type: "error",
          })
        }
      >
        Report error
      </Button>
    </ToastToaster>,
  );
  await screen.getByRole("button", { name: "Report error" }).click();
  await userEvent.keyboard("{F6}");
  await expect.element(page.getByRole("region", { name: "Notifications" })).toHaveFocus();
  await userEvent.tab();
  const notification = page.getByRole("alertdialog", { name: "Connection lost" });
  await expect.element(notification).toHaveFocus();
  await expect.element(notification).toHaveAccessibleDescription("Reconnect to continue.");
  await userEvent.keyboard("{Escape}");
  await expect.element(notification).not.toBeInTheDocument();
});

test("a short toast description fits beside its close button on a phone", async () => {
  // The narrowest common phone. macOS lays out fractional glyph widths, which need 3px more than Linux.
  await page.viewport(320, 568);
  const manager = createToastManager();
  const screen = await render(
    <DensityProvider density="touch">
      <ToastToaster toastManager={manager} timeout={0}>
        <Button
          onClick={() => manager.add({ title: "Saved", description: "Your changes are saved.", type: "success" })}
        >
          Save changes
        </Button>
      </ToastToaster>
    </DensityProvider>,
  );
  await screen.getByRole("button", { name: "Save changes" }).click();
  const description = page.getByText("Your changes are saved.", { exact: true });
  await expect.element(description).toBeVisible();
  await description.element().ownerDocument.fonts.ready;
  const text = description.element();
  expect(text.getBoundingClientRect().height).toBeCloseTo(parseFloat(getComputedStyle(text).lineHeight), 0);
});

test("native pointer swipe dismisses Toast", async () => {
  await page.viewport(390, 760);
  const manager = createToastManager();
  let isClosed = false;
  const screen = await render(
    <ToastToaster toastManager={manager} timeout={0}>
      <Button
        onClick={() =>
          manager.add({
            title: "Swipe notification",
            onClose: () => {
              isClosed = true;
            },
          })
        }
      >
        Create notification
      </Button>
    </ToastToaster>,
  );
  await screen.getByRole("button", { name: "Create notification" }).click();
  const notification = page.getByRole("dialog", { name: "Swipe notification" });
  await expect.element(notification).toBeVisible();
  await expect.poll(() => notification.element().getAnimations().length).toBe(0);
  await commands.nativeSwipe('[data-slot="toast"]', 150, 0);
  await expect.poll(() => isClosed).toBe(true);
  await expect.element(notification).not.toBeInTheDocument();
});

test("imperative toast supports action, cancel, preventDefault, and promise updates", async () => {
  await page.viewport(520, 480);
  let cancelled = false;
  let undone = false;
  let keptOpen = false;
  const pending = Promise.withResolvers<string>();
  const failing = Promise.withResolvers<string>();
  const screen = await render(<ToastToaster timeout={0} />);

  toast("Keep open check", {
    timeout: Infinity,
    type: "default",
    action: {
      label: "Stay",
      onClick: (event) => {
        event.preventDefault();
        keptOpen = true;
      },
    },
  });
  await expect.element(page.getByRole("heading", { name: "Keep open check" })).toBeVisible();
  await page.getByRole("button", { name: "Stay" }).click();
  expect(keptOpen).toBe(true);
  await expect.element(page.getByRole("heading", { name: "Keep open check" })).toBeVisible();
  toast.dismiss();
  await expect.element(page.getByRole("heading", { name: "Keep open check" })).not.toBeInTheDocument();

  toast("Archived page", {
    closeButton: false,
    cancel: {
      label: "Keep",
      onClick: (event) => {
        event.preventDefault();
        cancelled = true;
      },
    },
    action: {
      label: (
        <>
          <Undo2Icon data-icon="inline-start" aria-hidden="true" />
          Undo
        </>
      ),
      onClick: () => {
        undone = true;
      },
    },
  });
  const archivedHeading = page.getByRole("heading", { name: "Archived page" });
  await expect.element(archivedHeading).toBeVisible();
  const card = archivedHeading.element().closest<HTMLElement>('[data-slot="toast"]')!;
  const content = card.querySelector<HTMLElement>('[data-slot="toast-content"]')!;
  const footer = card.querySelector<HTMLElement>('[data-slot="toast-footer"]')!;
  const undoButton = page.getByRole("button", { name: "Undo" });
  await expect.element(undoButton).toBeVisible();
  expect(footer.getBoundingClientRect().top).toBeGreaterThanOrEqual(content.getBoundingClientRect().bottom - 1);
  expect(undoButton.element().getBoundingClientRect().right).toBeGreaterThan(
    footer.getBoundingClientRect().left + footer.getBoundingClientRect().width / 2,
  );
  await page.getByRole("button", { name: "Keep" }).click();
  expect(cancelled).toBe(true);
  await expect.element(page.getByRole("heading", { name: "Archived page" })).toBeVisible();
  await undoButton.click();
  expect(undone).toBe(true);
  await expect.element(page.getByRole("heading", { name: "Archived page" })).not.toBeInTheDocument();

  const resolvedPromise = toast.promise(pending.promise, {
    loading: "Uploading",
    success: (name) => ({ title: `Uploaded ${name}`, description: "Ready to share." }),
    error: "Upload failed",
  });
  await expect.element(page.getByRole("heading", { name: "Uploading" })).toBeVisible();
  pending.resolve("notes.md");
  await expect(resolvedPromise).resolves.toBe("notes.md");
  await expect.element(page.getByRole("heading", { name: "Uploaded notes.md" })).toBeVisible();
  toast.dismiss();

  const rejectedPromise = toast.promise(failing.promise, {
    loading: { title: "Saving", description: "Contacting server." },
    success: "Saved",
    error: (err) => ({ title: "Save failed", description: err instanceof Error ? err.message : "Unknown" }),
  });
  await expect.element(page.getByRole("heading", { name: "Saving" })).toBeVisible();
  failing.reject(new Error("Offline"));
  await expect(rejectedPromise).rejects.toThrow("Offline");
  await expect.element(page.getByRole("heading", { name: "Save failed" })).toBeVisible();
  await expect.element(page.getByText("Offline")).toBeVisible();
  toast.dismiss();
  await expect.element(page.getByRole("heading", { name: "Save failed" })).not.toBeInTheDocument();
  void screen;
});

test.each([
  [true, "polite"],
  [false, null],
] as const)("live=%s controls ToastToaster viewport live-region attributes", async (live, ariaLive) => {
  const manager = createToastManager();
  await render(<ToastToaster toastManager={manager} live={live} label="Notifications" timeout={0} />);
  manager.add({ title: "Live region check" });
  await expect.element(page.getByRole("heading", { name: "Live region check" })).toBeVisible();
  const region = page.getByRole("region", { name: "Notifications" }).element();
  expect(region.getAttribute("aria-live")).toBe(ariaLive);
  expect(region.hasAttribute("aria-atomic")).toBe(live);
  expect(region.hasAttribute("aria-relevant")).toBe(live);
  manager.close();
  await expect.element(page.getByRole("heading", { name: "Live region check" })).not.toBeInTheDocument();
});

test.each(["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] as const)(
  "position=%s respects mobileOffset on phone and offset on desktop",
  async (position) => {
    await page.viewport(390, 760);
    const manager = createToastManager();
    await render(
      <ToastToaster
        toastManager={manager}
        position={position}
        offset={{ top: 24, right: 32, bottom: 28, left: 40 }}
        mobileOffset={{ top: 12, right: 20, bottom: 16, left: 24 }}
        timeout={0}
      />,
    );
    manager.add({ title: `Toast ${position}` });
    const heading = page.getByRole("heading", { name: `Toast ${position}` });
    await expect.element(heading).toBeVisible();
    const toastElement = heading.element().closest<HTMLElement>('[data-slot="toast"]')!;
    await expect.poll(() => toastElement.getBoundingClientRect().left).toBe(24);
    await expect.poll(() => toastElement.getBoundingClientRect().right).toBe(370);
    await page.viewport(900, 760);
    if (position.endsWith("left")) {
      await expect.poll(() => toastElement.getBoundingClientRect().left).toBe(40);
    } else if (position.endsWith("right")) {
      await expect.poll(() => toastElement.getBoundingClientRect().right).toBe(900 - 32);
    }
    manager.close();
    await expect.element(page.getByRole("heading", { name: `Toast ${position}` })).not.toBeInTheDocument();
  },
);
