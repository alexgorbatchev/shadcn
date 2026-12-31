import type { Meta, StoryObj } from "@storybook/react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "../../DropdownMenu";
import { MenuEmpty, MenuFilterProvider, MenuInput, MenuList } from "../../MenuParts";
import type { MenuPoint } from "../../../menu/types";
import { Button } from "../../Button";
import { DirectionProvider } from "../../DirectionProvider";
import { expect, fireEvent, fn, userEvent, waitFor, within } from "storybook/test";
import { useState, type KeyboardEvent, type ReactElement } from "react";
import {
  AudioLinesIcon,
  BellIcon,
  FileSymlinkIcon,
  Building2Icon,
  CreditCardIcon,
  FileIcon,
  LogOutIcon,
  MailIcon,
  MenuIcon,
  MessageSquareIcon,
  SaveIcon,
  SettingsIcon,
  TrashIcon,
  WalletIcon,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "../../Avatar";
import { fixture_avatarImage } from "../fixtures";
import { getFirstLine } from "../geometry";

type IconMenuProps = { hasIcons?: boolean };

export const AnchorWidth: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <MenuIcon data-icon="inline-start" />
        Choose a workspace action
      </DropdownMenuTrigger>
      <DropdownMenuContent width="anchor">
        <DropdownMenuGroup>
          <DropdownMenuItem>Open</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Choose a workspace action" });
    await userEvent.click(trigger);
    const menu = await within(canvasElement.ownerDocument.body).findByRole("menu");
    await waitFor(() =>
      expect(Math.abs(menu.getBoundingClientRect().width - trigger.getBoundingClientRect().width)).toBeLessThanOrEqual(
        1,
      ),
    );
    await userEvent.keyboard("{Escape}");
  },
};

export const IconTriggerContentWidth: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button size="icon-sm" aria-label="Track actions" />}>
        <FileIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>Remove from collection…</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Track actions" }));
    const item = await within(canvasElement.ownerDocument.body).findByRole("menuitem", {
      name: "Remove from collection…",
    });
    const text = canvasElement.ownerDocument.createRange();
    text.selectNodeContents(item.querySelector("[data-slot=control-label]") ?? item);
    await expect(text.getClientRects()).toHaveLength(1);
    await expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth);
    await userEvent.keyboard("{Escape}");
  },
};

function NotificationMenu({ hasIcons = false }: IconMenuProps): ReactElement {
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);
  const [push, setPush] = useState(true);
  return (
    <div className="flex flex-col items-start gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <SettingsIcon data-icon="inline-start" />
          Notification preferences
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-64">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={email} onCheckedChange={setEmail}>
              {hasIcons && <MailIcon aria-hidden="true" />}Email notifications
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={sms} onCheckedChange={setSms}>
              {hasIcons && <MessageSquareIcon aria-hidden="true" />}SMS notifications
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={push} onCheckedChange={setPush}>
              {hasIcons && <BellIcon aria-hidden="true" />}Push notifications
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="block max-w-full min-w-0 wrap-anywhere" aria-label="Notification preferences" dir="ltr">
        Email {email ? "on" : "off"}, SMS {sms ? "on" : "off"}, push {push ? "on" : "off"}
      </output>
    </div>
  );
}

const paymentLabels: Record<string, string> = { card: "credit card", wallet: "wallet", bank: "bank transfer" };

function PaymentMenu({ hasIcons = false }: IconMenuProps): ReactElement {
  const [payment, setPayment] = useState("card");
  return (
    <div className="flex flex-col items-start gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <CreditCardIcon data-icon="inline-start" />
          Payment method
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-64">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Payment</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={payment} onValueChange={setPayment}>
              <DropdownMenuRadioItem value="card">
                {hasIcons && <CreditCardIcon aria-hidden="true" />}Credit card
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="wallet">
                {hasIcons && <WalletIcon aria-hidden="true" />}Wallet
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="bank">
                {hasIcons && <Building2Icon aria-hidden="true" />}Bank transfer
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <output aria-label="Payment method">Pay by {paymentLabels[payment]}</output>
    </div>
  );
}

async function exerciseNotifications(canvasElement: HTMLElement): Promise<void> {
  const canvas = within(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  const trigger = canvas.getByRole("button", { name: "Notification preferences" });
  await userEvent.click(trigger);
  const sms = await body.findByRole("menuitemcheckbox", { name: "SMS notifications" });
  await userEvent.click(sms);
  await expect(sms).toHaveAttribute("aria-checked", "true");
  await userEvent.click(body.getByRole("menuitemcheckbox", { name: "Email notifications" }));
  await expect(body.getByRole("menuitemcheckbox", { name: "Push notifications" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
  await expect(canvas.getByRole("status", { name: "Notification preferences" })).toHaveTextContent(
    "Email off, SMS on, push on",
  );
  await userEvent.click(trigger);
  await expect(await body.findByRole("menuitemcheckbox", { name: "SMS notifications" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
  await expect(trigger).toHaveFocus();
}

async function exercisePayment(canvasElement: HTMLElement): Promise<void> {
  const canvas = within(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  const trigger = canvas.getByRole("button", { name: "Payment method" });
  await userEvent.click(trigger);
  await expect(await body.findByRole("menuitemradio", { name: "Credit card" })).toHaveAttribute("aria-checked", "true");
  await userEvent.click(body.getByRole("menuitemradio", { name: "Bank transfer" }));
  await expect(body.getByRole("menuitemradio", { name: "Bank transfer" })).toHaveAttribute("aria-checked", "true");
  await expect(body.getByRole("menuitemradio", { name: "Credit card" })).toHaveAttribute("aria-checked", "false");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
  await expect(canvas.getByRole("status", { name: "Payment method" })).toHaveTextContent("Pay by bank transfer");
  await expect(trigger).toHaveFocus();
}

const onSelect = fn();
const contentClassName = fn(() => "font-normal");
const itemClassName = fn(() => "font-normal");
const labelClassName = fn(() => "font-normal");
const subTriggerClassName = fn(() => "font-normal");
const subContentClassName = fn(() => "font-normal");
const checkboxClassName = fn(() => "font-normal");
const radioClassName = fn(() => "font-normal");
const separatorClassName = fn(() => "font-normal");
const meta: Meta<typeof DropdownMenu> = {
  title: "@alexgorbatchev/shadcn/components/navigation/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs", "test"],
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <MenuIcon data-icon="inline-start" />
        Project menu
      </DropdownMenuTrigger>
      <DropdownMenuContent className={contentClassName}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className={labelClassName}>Project</DropdownMenuLabel>
          <DropdownMenuItem className={itemClassName} onClick={onSelect}>
            Open<DropdownMenuShortcut>⌘O</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className={subTriggerClassName}>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent className={subContentClassName}>
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={onSelect}>Copy link</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className={separatorClassName} />
        <DropdownMenuGroup>
          <DropdownMenuCheckboxItem className={checkboxClassName} defaultChecked>
            Notifications
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="daily">
          <DropdownMenuRadioItem value="daily">Daily</DropdownMenuRadioItem>
          <DropdownMenuRadioItem className={radioClassName} value="weekly">
            Weekly
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={onSelect}>
            Delete project
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
export default meta;
type Story = StoryObj<typeof DropdownMenu>;

async function exerciseMenu(canvasElement: HTMLElement): Promise<void> {
  const canvas = within(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  const menu = await body.findByRole("menu");
  await expect(within(menu).getByRole("menuitem", { name: "Archive" })).toHaveAttribute("aria-disabled", "true");
  await expect(contentClassName).toHaveBeenCalledWith(expect.objectContaining({ open: true }));
  await expect(itemClassName).toHaveBeenCalledWith(expect.any(Object));
  await expect(labelClassName).toHaveBeenCalledWith(expect.any(Object));
  await expect(separatorClassName).toHaveBeenCalledWith(expect.any(Object));
  const checkbox = within(menu).getByRole("menuitemcheckbox", { name: "Notifications" });
  await expect(checkbox).toHaveAttribute("aria-checked", "true");
  await userEvent.click(checkbox);
  await expect(checkbox).toHaveAttribute("aria-checked", "false");
  await expect(checkboxClassName).toHaveBeenCalledWith(expect.objectContaining({ checked: false }));
  await userEvent.click(within(menu).getByRole("menuitemradio", { name: "Weekly" }));
  await expect(radioClassName).toHaveBeenCalledWith(expect.objectContaining({ checked: true }));
  await userEvent.click(within(menu).getByRole("menuitem", { name: "Share" }));
  await userEvent.click(await body.findByRole("menuitem", { name: "Copy link" }));
  await expect(subTriggerClassName).toHaveBeenCalledWith(expect.objectContaining({ open: true }));
  await expect(subContentClassName).toHaveBeenCalledWith(expect.objectContaining({ open: true }));
  await expect(onSelect).toHaveBeenCalled();
  await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
  await expect(canvas.getByRole("button", { name: "Project menu" })).toHaveFocus();
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Project menu" }));
    await exerciseMenu(canvasElement);
  },
};
export const Open: Story = {
  args: { defaultOpen: true },
  parameters: { docs: { story: { inline: false, height: "480px" } } },
  play: async ({ canvasElement }) => exerciseMenu(canvasElement),
};

export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Project menu" });
    await userEvent.click(trigger);
    const menu = await body.findByRole("menu");
    await expect(getComputedStyle(menu).direction).toBe("rtl");
    await waitFor(() =>
      expect(Math.abs(menu.getBoundingClientRect().right - trigger.getBoundingClientRect().right)).toBeLessThanOrEqual(
        1,
      ),
    );
    const checkbox = within(menu).getByRole("menuitemcheckbox", { name: "Notifications" });
    const indicator = checkbox.querySelector("svg")!;
    await expect(indicator.getBoundingClientRect().right).toBeLessThan(
      checkbox.getBoundingClientRect().left + checkbox.getBoundingClientRect().width / 2,
    );
    const checkedStyle = getComputedStyle(checkbox);
    await expect(parseFloat(checkedStyle.paddingLeft)).toBeGreaterThan(parseFloat(checkedStyle.paddingRight));
    const radio = within(menu).getByRole("menuitemradio", { name: "Daily" });
    await expect(radio.querySelector("svg")!.getBoundingClientRect().right).toBeLessThan(
      radio.getBoundingClientRect().left + radio.getBoundingClientRect().width / 2,
    );
    const shortcut = within(menu).getByText("⌘O");
    await expect(shortcut.getBoundingClientRect().right).toBeLessThan(
      menu.getBoundingClientRect().left + menu.getBoundingClientRect().width / 2,
    );
    await userEvent.click(checkbox);
    await expect(checkbox).toHaveAttribute("aria-checked", "false");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const RightToLeftSubmenu: Story = {
  decorators: RightToLeft.decorators,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Project menu" }));
    const share = await body.findByRole("menuitem", { name: "Share" });
    await userEvent.click(share);
    const copy = await body.findByRole("menuitem", { name: "Copy link" });
    const submenu = copy.closest('[role="menu"]')!;
    await waitFor(() =>
      expect(submenu.getBoundingClientRect().right).toBeLessThanOrEqual(share.getBoundingClientRect().left + 1),
    );
    await expect(getComputedStyle(submenu).direction).toBe("rtl");
    const arrow = share.querySelector("svg")!;
    await expect(arrow.getBoundingClientRect().right).toBeLessThan(
      share.getBoundingClientRect().left + share.getBoundingClientRect().width / 2,
    );
    await expect(arrow.getScreenCTM()!.a).toBeLessThan(0);
    await userEvent.click(copy);
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Project menu" })).toHaveFocus();
  },
};

export const RightToLeftInset: Story = {
  decorators: RightToLeft.decorators,
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <MenuIcon data-icon="inline-start" />
        Inset menu
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel inset>Document actions</DropdownMenuLabel>
          <DropdownMenuItem inset>
            New document<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger inset>Share document</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>Copy document link</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Inset menu" });
    await userEvent.click(trigger);
    const menu = await body.findByRole("menu");
    for (const element of [
      within(menu).getByText("Document actions"),
      within(menu).getByRole("menuitem", { name: "New document Ctrl+N" }),
      within(menu).getByRole("menuitem", { name: "Share document" }),
    ]) {
      const style = getComputedStyle(element);
      await expect(parseFloat(style.paddingRight)).toBeGreaterThan(parseFloat(style.paddingLeft));
    }
    await userEvent.click(within(menu).getByRole("menuitem", { name: "New document Ctrl+N" }));
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const Payload: Story = {
  render: () => (
    <DropdownMenu<string>>
      {({ payload }) => (
        <>
          <DropdownMenuTrigger<string> payload="Project alpha" render={<Button variant="outline" />}>
            <MenuIcon data-icon="inline-start" />
            Alpha actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{payload?.toUpperCase()}</DropdownMenuLabel>
              <DropdownMenuItem>Open project</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </>
      )}
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Alpha actions" });
    await userEvent.click(trigger);
    const menu = await body.findByRole("menu");
    await waitFor(() => expect(within(menu).getByText("PROJECT ALPHA")).toBeVisible());
    await userEvent.click(within(menu).getByRole("menuitem", { name: "Open project" }));
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const Checkboxes: Story = {
  render: () => <NotificationMenu />,
  play: ({ canvasElement }) => exerciseNotifications(canvasElement),
};
export const CheckboxIcons: Story = {
  render: () => <NotificationMenu hasIcons />,
  play: async ({ canvasElement }) => {
    await exerciseNotifications(canvasElement);
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Notification preferences" }));
    const sms = await within(canvasElement.ownerDocument.body).findByRole("menuitemcheckbox", {
      name: "SMS notifications",
    });
    const icons = sms.querySelectorAll("svg");
    await expect(icons).toHaveLength(2);
    const leading = icons[1]!;
    const indicator = icons[0]!;
    await expect(leading).toHaveAttribute("aria-hidden", "true");
    await expect(leading.getBoundingClientRect().width).toBe(16);
    await expect(Math.abs(leading.getBoundingClientRect().x - indicator.getBoundingClientRect().x)).toBeGreaterThan(32);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(canvasElement.ownerDocument.body).queryByRole("menu")).not.toBeInTheDocument());
  },
};
export const RightToLeftCheckboxIcons: Story = { ...CheckboxIcons, decorators: RightToLeft.decorators };
export const RadioGroup: Story = {
  render: () => <PaymentMenu />,
  play: ({ canvasElement }) => exercisePayment(canvasElement),
};
export const RadioIcons: Story = {
  render: () => <PaymentMenu hasIcons />,
  play: async ({ canvasElement }) => {
    await exercisePayment(canvasElement);
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Payment method" }));
    const selected = await body.findByRole("menuitemradio", { name: "Bank transfer" });
    const icons = selected.querySelectorAll("svg");
    await expect(icons).toHaveLength(2);
    await expect(Math.abs(icons[0]!.getBoundingClientRect().x - icons[1]!.getBoundingClientRect().x)).toBeGreaterThan(
      32,
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
  },
};
export const RightToLeftRadioIcons: Story = { ...RadioIcons, decorators: RightToLeft.decorators };

export const Icons: Story = {
  render: function Render() {
    const [action, setAction] = useState("No action");
    return (
      <div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <MenuIcon data-icon="inline-start" />
            File actions
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Created")}>
                <FileIcon aria-hidden="true" />
                New file<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setAction("Saved")}>
                <SaveIcon aria-hidden="true" />
                Save<DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="File action">{action}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "File actions" });
    await userEvent.click(trigger);
    const save = await body.findByRole("menuitem", { name: "Save Ctrl+S" });
    await waitFor(() => expect(save).toBeVisible());
    await expect(save.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    await expect(save.querySelector("svg")!.getBoundingClientRect().width).toBe(16);
    await userEvent.click(save);
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(canvas.getByRole("status", { name: "File action" })).toHaveTextContent("Saved");
    await expect(trigger).toHaveFocus();
  },
};
export const RightToLeftIcons: Story = { ...Icons, decorators: RightToLeft.decorators };

export const Destructive: Story = {
  render: function Render() {
    const [isPresent, setIsPresent] = useState(true);
    return (
      <div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <MenuIcon data-icon="inline-start" />
            Draft actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Discard draft</DropdownMenuLabel>
              <DropdownMenuItem variant="destructive" disabled={!isPresent} onClick={() => setIsPresent(false)}>
                <TrashIcon aria-hidden="true" />
                Discard draft
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Draft status">{isPresent ? "Draft available" : "Draft discarded"}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Draft actions" });
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("menuitem", { name: "Discard draft" }));
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(canvas.getByRole("status", { name: "Draft status" })).toHaveTextContent("Draft discarded");
    await userEvent.click(trigger);
    await expect(await body.findByRole("menuitem", { name: "Discard draft" })).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
  },
};

export const AvatarAccount: Story = {
  render: function Render() {
    const [action, setAction] = useState("Signed in");
    return (
      <div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Account menu" render={<Button variant="ghost" size="icon" />}>
            <Avatar size="control">
              <AvatarImage src={fixture_avatarImage} alt="Alex" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Alex</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Account settings opened")}>
                <SettingsIcon aria-hidden="true" />
                Account settings
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setAction("Signed out")}>
                <LogOutIcon aria-hidden="true" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Account status">{action}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Account menu" });
    const avatar = trigger.querySelector("[data-slot=avatar]")!.getBoundingClientRect();
    await expect(avatar.width).toBeLessThan(trigger.getBoundingClientRect().width);
    await expect(avatar.height).toBeLessThan(trigger.getBoundingClientRect().height);
    await waitFor(() => expect(canvas.getByRole("img", { name: "Alex" })).toBeVisible());
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    const menu = await body.findByRole("menu");
    await waitFor(() => expect(body.getByRole("menuitem", { name: "Account settings" })).toHaveFocus());
    await userEvent.keyboard("{End}{Enter}");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(canvas.getByRole("status", { name: "Account status" })).toHaveTextContent("Signed out");
    await expect(trigger).toHaveFocus();
  },
};
export const RightToLeftAvatarAccount: Story = { ...AvatarAccount, decorators: RightToLeft.decorators };

export const Complex: Story = {
  render: function Render() {
    const [action, setAction] = useState("No action");
    const [sidebar, setSidebar] = useState(true);
    const [theme, setTheme] = useState("light");
    const [push, setPush] = useState(false);
    return (
      <div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <MenuIcon data-icon="inline-start" />
            Workspace actions
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setAction("Created")}>
                <FileIcon aria-hidden="true" />
                New file<DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Recent projects</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Recent</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setAction("Alpha opened")}>Alpha</DropdownMenuItem>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>More projects</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuItem onClick={() => setAction("Gamma opened")}>Gamma</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>View</DropdownMenuLabel>
              <DropdownMenuCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
                Show sidebar
              </DropdownMenuCheckboxItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Theme</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <SettingsIcon aria-hidden="true" />
                  Settings
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <BellIcon aria-hidden="true" />
                        Notifications
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuGroup>
                          <DropdownMenuCheckboxItem checked={push} onCheckedChange={setPush}>
                            <BellIcon aria-hidden="true" />
                            Push notifications
                          </DropdownMenuCheckboxItem>
                        </DropdownMenuGroup>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Last action">{action}</output>
          </p>
          <p>
            Sidebar: <output aria-label="Sidebar">{sidebar ? "Shown" : "Hidden"}</output>
          </p>
          <p>
            Theme:{" "}
            <output aria-label="Theme" className="capitalize">
              {theme}
            </output>
          </p>
          <p>
            Push notifications: <output aria-label="Push notifications">{push ? "On" : "Off"}</output>
          </p>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Workspace actions" });
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("menuitem", { name: "Recent projects" }));
    await userEvent.click(await body.findByRole("menuitem", { name: "More projects" }));
    await userEvent.click(await body.findByRole("menuitem", { name: "Gamma" }));
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("menuitemcheckbox", { name: "Show sidebar" }));
    await userEvent.click(body.getByRole("menuitem", { name: "Theme" }));
    await userEvent.click(await body.findByRole("menuitemradio", { name: "Dark" }));
    await userEvent.keyboard("{Escape}{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("menuitem", { name: "Settings" }));
    await userEvent.click(await body.findByRole("menuitem", { name: "Notifications" }));
    const push = await body.findByRole("menuitemcheckbox", { name: "Push notifications" });
    await userEvent.click(push);
    await expect(push).toHaveAttribute("aria-checked", "true");
    await expect(canvas.getByRole("status", { name: "Last action" })).toHaveTextContent("Gamma opened");
    await expect(canvas.getByRole("status", { name: "Sidebar" })).toHaveTextContent("Hidden");
    await expect(canvas.getByRole("status", { name: "Theme" })).toHaveTextContent("dark");
    await expect(canvas.getByRole("status", { name: "Push notifications" })).toHaveTextContent("On");
    await userEvent.keyboard("{Escape}{Escape}{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};
export const RightToLeftComplex: Story = { ...Complex, decorators: RightToLeft.decorators };

export const DisabledReasons: Story = {
  render: function Render() {
    const [action, setAction] = useState("None");
    const [attempts, setAttempts] = useState(0);
    return (
      <div className="flex flex-col items-start gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <MenuIcon data-icon="inline-start" />
            Track actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setAction("Edit")}>
                <FileIcon />
                Edit track info…
              </DropdownMenuItem>
              <DropdownMenuItem
                disabledReason="One track only"
                onClick={() => setAction("Move")}
                onDisabledSelect={() => setAttempts((current) => current + 1)}
              >
                <FileSymlinkIcon aria-hidden="true" />
                Move audio file…
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setAction("Analyze")}>
                <AudioLinesIcon aria-hidden="true" />
                Analyze…
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Menu action">{action}</output>
          </p>
          <p>
            Unavailable command:{" "}
            <output aria-label="Announcements" className="inline-block">
              {attempts ? `One track only (${attempts})` : "None"}
            </output>
          </p>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const announcements = canvas.getByLabelText("Announcements");
    await userEvent.click(canvas.getByRole("button", { name: "Track actions" }));
    const menu = within(await within(canvasElement.ownerDocument.body).findByRole("menu"));
    const move = menu.getByRole("menuitem", { name: /Move audio file/ });
    await expect(move).toHaveAttribute("aria-disabled", "true");
    await expect(move).toHaveAccessibleDescription("One track only");
    const reason = menu.getByText("One track only");
    await waitFor(() => expect(reason).toBeVisible());
    const icon = move.querySelector("svg")!;
    await expect(reason.getBoundingClientRect().top - icon.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(8);
    await userEvent.keyboard("{ArrowDown}");
    await expect(menu.getByRole("menuitem", { name: /Edit track info/ })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(move).toHaveFocus();
    // Enter, Space or a click on the disabled item reports the attempt once and runs nothing; the menu stays open.
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Menu action")).toHaveTextContent("None");
    await expect(announcements).toHaveTextContent("One track only (1)");
    await userEvent.keyboard("[Space]");
    await expect(announcements).toHaveTextContent("One track only (2)");
    await userEvent.click(move);
    await expect(announcements).toHaveTextContent("One track only (3)");
    await expect(move).toBeVisible();
    await expect(canvas.getByLabelText("Menu action")).toHaveTextContent("None");
    // Auto-repeat of a held Enter reports nothing more.
    fireEvent.keyDown(move, { key: "Enter", repeat: true });
    await expect(announcements).toHaveTextContent("One track only (3)");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(canvas.getByLabelText("Menu action")).toHaveTextContent("Analyze");
    await expect(announcements).toHaveTextContent("One track only (3)");
  },
};

/** A short secondary line under an item's label says what it changes; it describes the item without renaming it. */
export const Descriptions: Story = {
  render: function Render() {
    const [action, setAction] = useState("None");
    return (
      <div className="flex flex-col items-start gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <MenuIcon data-icon="inline-start" />
            Track actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem description="writes into the files" onClick={() => setAction("File tags")}>
                <FileIcon />
                File tags…
              </DropdownMenuItem>
              <DropdownMenuItem description="moves the file" disabledReason="One track only">
                <FileSymlinkIcon aria-hidden="true" />
                Move audio file…
              </DropdownMenuItem>
              <DropdownMenuItem description="reads the audio again">
                <AudioLinesIcon aria-hidden="true" />
                Analyze…
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <output aria-label="Menu action">{action}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Track actions" }));
    const menu = within(await within(canvasElement.ownerDocument.body).findByRole("menu"));
    const fileTags = menu.getByRole("menuitem", { name: "File tags…" });
    await waitFor(() => expect(menu.getByText("writes into the files")).toBeVisible());
    // A description starts under the label, past the icon.
    const descriptionStart = getFirstLine(menu.getByText("writes into the files")).left;
    await expect(descriptionStart).toBeCloseTo(getFirstLine(fileTags).left, 0);
    await expect(fileTags).toHaveAccessibleDescription("writes into the files");
    await expect(fileTags).not.toHaveAccessibleName(/writes into the files/);
    await expect(menu.getByRole("menuitem", { name: "Analyze…" })).toHaveAccessibleDescription("reads the audio again");
    // With a disabled reason too, the description comes first and both describe the item.
    const move = menu.getByRole("menuitem", { name: /^Move audio file…/ });
    await expect(move).not.toHaveAccessibleName(/moves the file/);
    await expect(move).toHaveAttribute("aria-disabled", "true");
    await expect(move).toHaveAccessibleDescription("moves the file One track only");
    await expect(menu.getByText("moves the file")).toBeVisible();
    await expect(
      menu.getByText("moves the file").compareDocumentPosition(menu.getByText("One track only")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    // The description sits on its own line under the label.
    const icon = fileTags.querySelector("svg");
    await expect(icon).toBeInstanceOf(SVGElement);
    await expect(menu.getByText("writes into the files").getBoundingClientRect().top).toBeGreaterThanOrEqual(
      icon?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
    );
    await userEvent.click(fileTags);
    await expect(canvas.getByLabelText("Menu action")).toHaveTextContent("File tags");
  },
};

/** A shared menu opened at the pointer by a right-click on any row, as one menu instance serves a whole list. */
export const AtPoint: Story = {
  render: function Render() {
    const [point, setPoint] = useState<MenuPoint>();
    const [row, setRow] = useState<string>();
    return (
      <div className="flex flex-col gap-1">
        {["Alpha", "Bravo", "Charlie"].map((name) => (
          <div
            key={name}
            role="button"
            tabIndex={0}
            className="rounded-sm border border-border px-2 py-1"
            onContextMenu={(event) => {
              event.preventDefault();
              setRow(name);
              setPoint({ clientX: event.clientX, clientY: event.clientY });
            }}
          >
            {name}
          </div>
        ))}
        <DropdownMenu open={point !== undefined} onOpenChange={(isOpen) => !isOpen && setPoint(undefined)}>
          <DropdownMenuContent point={point} aria-label={`Actions for ${row ?? "row"}`}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{row}</DropdownMenuLabel>
              <DropdownMenuItem>Open</DropdownMenuItem>
              <DropdownMenuItem>Rename</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const row = canvas.getByRole("button", { name: "Bravo" });
    const rect = row.getBoundingClientRect();
    const x = Math.round(rect.left + 20);
    const y = Math.round(rect.top + rect.height / 2);
    fireEvent.contextMenu(row, { clientX: x, clientY: y });
    const menu = await body.findByRole("menu", { name: "Actions for Bravo" });
    await waitFor(() => expect(Math.round(menu.getBoundingClientRect().left)).toBe(x));
    await expect(Math.round(menu.getBoundingClientRect().top)).toBe(y);
  },
};

/**
 * A menu opened from the keyboard on a row passes the row's top and height: it opens below the row, and a row near the
 * window's bottom gets it above, never over the row it acts on.
 */
export const AtRowFromKeyboard: Story = {
  render: function Render() {
    const [point, setPoint] = useState<MenuPoint>();
    const [row, setRow] = useState<string>();
    const openAt = (name: string, element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      setRow(name);
      setPoint({ clientX: rect.left + 16, clientY: rect.top, height: rect.height });
    };
    const rowProps = (name: string) => ({
      role: "button",
      tabIndex: 0,
      className: "rounded-sm border border-border px-2 py-1",
      onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "F10" || !event.shiftKey) return;
        event.preventDefault();
        openAt(name, event.currentTarget);
      },
    });
    return (
      <div className="flex h-[calc(100vh-2rem)] flex-col justify-between">
        <div {...rowProps("Alpha")}>Alpha</div>
        <div {...rowProps("Bravo")}>Bravo</div>
        <DropdownMenu open={point !== undefined} onOpenChange={(isOpen) => !isOpen && setPoint(undefined)}>
          <DropdownMenuContent point={point} aria-label={`Actions for ${row ?? "row"}`}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{row}</DropdownMenuLabel>
              <DropdownMenuItem>Open</DropdownMenuItem>
              <DropdownMenuItem>Rename</DropdownMenuItem>
              <DropdownMenuItem>Move</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const alpha = canvas.getByRole("button", { name: "Alpha" });
    alpha.focus();
    await userEvent.keyboard("{Shift>}{F10}{/Shift}");
    const below = await body.findByRole("menu", { name: "Actions for Alpha" });
    await waitFor(() =>
      expect(below.getBoundingClientRect().top).toBeGreaterThanOrEqual(alpha.getBoundingClientRect().bottom - 1),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    const bravo = canvas.getByRole("button", { name: "Bravo" });
    bravo.focus();
    await userEvent.keyboard("{Shift>}{F10}{/Shift}");
    const above = await body.findByRole("menu", { name: "Actions for Bravo" });
    await waitFor(() =>
      expect(above.getBoundingClientRect().bottom).toBeLessThanOrEqual(bravo.getBoundingClientRect().top + 1),
    );
  },
};

const PLAYLISTS = ["Warm up", "Peak time", "Closing", "Deep house", "Disco edits", "Techno"];

/** A submenu with a filter field at its top, for a list longer than a menu should show at once. */
export const FilterableSubmenu: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <MenuIcon data-icon="inline-start" />
        Track actions
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <MenuFilterProvider>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Add to playlist</DropdownMenuSubTrigger>
              <DropdownMenuSubContent aria-label="Add to playlist">
                <MenuInput aria-label="Filter playlists" placeholder="Filter playlists" />
                <MenuList>
                  {PLAYLISTS.map((playlist) => (
                    <DropdownMenuItem key={playlist}>{playlist}</DropdownMenuItem>
                  ))}
                </MenuList>
                <MenuEmpty>No playlists match</MenuEmpty>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </MenuFilterProvider>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Track actions" }));
    await userEvent.click(await body.findByRole("menuitem", { name: "Add to playlist" }));
    const submenu = await body.findByRole("menu", { name: "Add to playlist" });
    // The filter field sits beside the list of items, which is the element with the menu role.
    const input = body.getByRole("searchbox", { name: "Filter playlists" });
    await userEvent.type(input, "dis");
    await waitFor(() =>
      expect(
        within(submenu)
          .getAllByRole("menuitem")
          .map((item) => item.textContent),
      ).toEqual(["Disco edits"]),
    );
  },
};
