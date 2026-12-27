import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { NewPasswordForm } from "../../NewPasswordForm";

type Deferred = { promise: Promise<void>; resolve: () => void };

function deferred(): Deferred {
  let resolve = (): void => undefined;
  const promise = new Promise<void>((settle) => {
    resolve = settle;
  });
  return { promise, resolve };
}

async function enterNewPassword(canvasElement: HTMLElement, password: string, confirmation = password): Promise<void> {
  const canvas = within(canvasElement);
  await userEvent.type(canvas.getByLabelText("New password"), password);
  await userEvent.type(canvas.getByLabelText("Repeat the password"), confirmation);
}

const meta: Meta<typeof NewPasswordForm> = {
  title: "@alexgorbatchev/shadcn/components/forms/NewPasswordForm",
  component: NewPasswordForm,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          'NewPasswordForm sets or changes the password of an account the app already knows: an invite or set-password link, a reset link, or a profile change-password section. It renders a bare `<form method="post">` for your own layout, such as a Card. The account\'s `username` shows as a visible read-only Email field with `autocomplete="username"`, so password managers save the new password under the right login. `requireCurrentPassword` adds a Current password field (`current-password`) first. New password and Repeat the password both use `autocomplete="new-password"`, and `minLength` (default 8) and `maxLength` set their `minlength`, `maxlength`, and `passwordrules`, so generated passwords pass; use the limits your server enforces. Ids and names stay stable across loads, built from `idPrefix` (default `new-password-form`); give each form on a page its own prefix. Differing passwords show The passwords do not match without calling `onSubmit({ currentPassword, password })`. While it runs the fields are disabled and the button shows a spinner; a rejected promise shows its message and re-enables the form. After success the form stays as it is: navigate away to finish.',
      },
    },
  },
  args: { username: "member@example.com", onSubmit: fn() },
};
export default meta;
type Story = StoryObj<typeof NewPasswordForm>;

export const SetPassword: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const form = canvas.getByRole("form", { name: "Set password" });
    await expect(form).toHaveAttribute("method", "post");
    await expect(form).toHaveAttribute("id", "new-password-form");
    const username = canvas.getByRole("textbox", { name: "Email" });
    await expect(username).toBeVisible();
    await expect(username).toHaveValue("member@example.com");
    await expect(username).toHaveAttribute("readonly");
    await expect(username).toHaveAttribute("type", "email");
    await expect(username).toHaveAttribute("name", "username");
    await expect(username).toHaveAttribute("autocomplete", "username");
    await expect(username).toHaveAttribute("id", "new-password-form-username");
    await expect(canvas.queryByLabelText("Current password")).not.toBeInTheDocument();
    const password = canvas.getByLabelText("New password");
    const confirmation = canvas.getByLabelText("Repeat the password");
    await expect(password).toHaveAttribute("id", "new-password-form-new-password");
    await expect(password).toHaveAttribute("name", "new-password-form-new-password");
    await expect(confirmation).toHaveAttribute("id", "new-password-form-confirm-password");
    await expect(confirmation).toHaveAttribute("name", "new-password-form-confirm-password");
    for (const field of [password, confirmation]) {
      await expect(field).toHaveAttribute("type", "password");
      await expect(field).toHaveAttribute("autocomplete", "new-password");
      await expect(field).toHaveAttribute("minlength", "8");
      await expect(field).not.toHaveAttribute("maxlength");
      await expect(field).toHaveAttribute("passwordrules", "minlength: 8;");
    }
    await expect(password).toHaveAccessibleDescription("Use at least 8 characters.");
    await enterNewPassword(canvasElement, "correct horse battery");
    await userEvent.click(canvas.getByRole("button", { name: "Set password" }));
    await expect(args.onSubmit).toHaveBeenCalledWith({ currentPassword: "", password: "correct horse battery" });
    await waitFor(() => expect(canvas.getByRole("button", { name: "Set password" })).toBeEnabled());
    await expect(password).toHaveValue("correct horse battery");
  },
};

export const ChangePassword: Story = {
  args: { requireCurrentPassword: true, idPrefix: "profile-password" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const form = canvas.getByRole("form", { name: "Change password" });
    await expect(form).toHaveAttribute("id", "profile-password");
    const current = canvas.getByLabelText("Current password");
    await expect(current).toHaveAttribute("type", "password");
    await expect(current).toHaveAttribute("autocomplete", "current-password");
    await expect(current).toHaveAttribute("id", "profile-password-current-password");
    await expect(current).not.toHaveAttribute("passwordrules");
    await expect(canvas.getByRole("textbox", { name: "Email" })).toHaveAttribute("id", "profile-password-username");
    await expect(canvas.getByLabelText("New password")).toHaveAttribute("id", "profile-password-new-password");
    const fields = [...form.querySelectorAll("input")].map((input) => input.getAttribute("autocomplete"));
    await expect(fields).toEqual(["username", "current-password", "new-password", "new-password"]);
    await userEvent.type(current, "old secret");
    await enterNewPassword(canvasElement, "new secret value");
    await userEvent.click(canvas.getByRole("button", { name: "Change password" }));
    await expect(args.onSubmit).toHaveBeenCalledWith({ currentPassword: "old secret", password: "new secret value" });
  },
};

export const PasswordLimits: Story = {
  args: { minLength: 12, maxLength: 64, submitLabel: "Save password", label: "Choose a password" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("form", { name: "Choose a password" })).toBeVisible();
    for (const field of [canvas.getByLabelText("New password"), canvas.getByLabelText("Repeat the password")]) {
      await expect(field).toHaveAttribute("minlength", "12");
      await expect(field).toHaveAttribute("maxlength", "64");
      await expect(field).toHaveAttribute("passwordrules", "minlength: 12; maxlength: 64;");
    }
    await expect(canvas.getByText("Use at least 12 characters.")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Save password" })).toBeEnabled();
  },
};

export const Mismatch: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await enterNewPassword(canvasElement, "first password", "second password");
    await userEvent.click(canvas.getByRole("button", { name: "Set password" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("The passwords do not match");
    const confirmation = canvas.getByLabelText("Repeat the password");
    await expect(confirmation).toHaveAttribute("aria-invalid", "true");
    await expect(confirmation).toHaveAccessibleDescription("The passwords do not match");
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await userEvent.type(confirmation, "!");
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
    await expect(confirmation).not.toHaveAttribute("aria-invalid");
  },
};

const pendingSubmit = deferred();

export const Pending: Story = {
  args: { onSubmit: fn(() => pendingSubmit.promise) },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await enterNewPassword(canvasElement, "correct horse battery");
    await userEvent.click(canvas.getByRole("button", { name: "Set password" }));
    const form = canvas.getByRole("form", { name: "Set password" });
    await waitFor(() => expect(form).toHaveAttribute("aria-busy", "true"));
    await expect(canvas.getByLabelText("New password")).toBeDisabled();
    await expect(canvas.getByLabelText("Repeat the password")).toBeDisabled();
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeDisabled();
    const button = canvas.getByRole("button", { name: "Set password" });
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(args.onSubmit).toHaveBeenCalledOnce();
    pendingSubmit.resolve();
    await waitFor(() => expect(form).toHaveAttribute("aria-busy", "false"));
    await expect(within(button).queryByRole("status")).not.toBeInTheDocument();
    await expect(button).toBeEnabled();
  },
};

export const SubmitFailure: Story = {
  args: { onSubmit: fn(() => Promise.reject(new Error("This link has expired."))) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await enterNewPassword(canvasElement, "correct horse battery");
    await userEvent.click(canvas.getByRole("button", { name: "Set password" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("This link has expired.");
    await waitFor(() => expect(canvas.getByLabelText("New password")).toBeEnabled());
    await expect(canvas.getByRole("button", { name: "Set password" })).toBeEnabled();
  },
};

export const UnknownFailure: Story = {
  args: { onSubmit: fn(() => Promise.reject("rejected")) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await enterNewPassword(canvasElement, "correct horse battery");
    await userEvent.click(canvas.getByRole("button", { name: "Set password" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Unable to submit. Please try again.");
  },
};

export const Disabled: Story = {
  args: { disabled: true, density: "compact" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeDisabled();
    await expect(canvas.getByLabelText("New password")).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Set password" })).toBeDisabled();
  },
};
