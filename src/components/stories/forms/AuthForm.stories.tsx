import { LogInIcon } from "lucide-react";
import { ButtonLink } from "../../ButtonLink";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, within, waitFor } from "storybook/test";
import { AuthForm } from "../../AuthForm";
const meta: Meta<typeof AuthForm> = {
  title: "@alexgorbatchev/shadcn/components/forms/AuthForm",
  component: AuthForm,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          'AuthForm is a carded sign-in, sign-up, or reset-password form that calls `onSubmit({ email, password, name })` and shows a rejected promise\'s message. Its markup follows password manager guidance: a `method="post"` form, `autocomplete="username"` on the email, `current-password` on sign-in and `new-password` on sign-up, and ids and names that stay stable across loads, built from `idPrefix` (default `auth-form`) and the mode, such as `auth-form-sign-up-email`. Give each AuthForm on a page its own `idPrefix`. On sign-up, `passwordMinLength` (default 8) and `passwordMaxLength` set `minlength`, `maxlength`, and `passwordrules` so generated passwords pass; use the limits your server enforces. To set a password for a known account, use NewPasswordForm.',
      },
    },
  },
  args: { onSubmit: fn() },
};
export default meta;
type Story = StoryObj<typeof AuthForm>;
export const SignIn: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const form = canvas.getByRole("form", { name: "Sign in" });
    await expect(form).toHaveAttribute("method", "post");
    await expect(form).toHaveAttribute("id", "auth-form-sign-in");
    const email = canvas.getByRole("textbox", { name: "Email" });
    await expect(email).toHaveAttribute("autocomplete", "username");
    await expect(email).toHaveAttribute("type", "email");
    await expect(email).toHaveAttribute("id", "auth-form-sign-in-email");
    await expect(email).toHaveAttribute("name", "auth-form-sign-in-email");
    const password = canvas.getByLabelText("Password");
    await expect(password).toHaveAttribute("autocomplete", "current-password");
    await expect(password).toHaveAttribute("id", "auth-form-sign-in-password");
    await expect(password).toHaveAttribute("name", "auth-form-sign-in-password");
    await expect(password).not.toHaveAttribute("passwordrules");
    await expect(password).not.toHaveAttribute("minlength");
    await userEvent.click(canvas.getByRole("button", { name: "Sign in" }));
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await userEvent.type(canvas.getByRole("textbox", { name: "Email" }), "alex@example.com");
    await userEvent.type(canvas.getByLabelText("Password"), "secret-password");
    await userEvent.click(canvas.getByRole("button", { name: "Sign in" }));
    await expect(args.onSubmit).toHaveBeenCalledWith({
      email: "alex@example.com",
      password: "secret-password",
      name: "",
    });
  },
};
export const SignUp: Story = {
  args: { mode: "sign-up" },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("form", { name: "Create an account" })).toHaveAttribute("method", "post");
    await expect(canvas.getByRole("textbox", { name: "Email" })).toHaveAttribute("autocomplete", "username");
    await expect(canvas.getByRole("textbox", { name: "Email" })).toHaveAttribute("id", "auth-form-sign-up-email");
    await expect(canvas.getByRole("textbox", { name: "Name" })).toHaveAttribute("id", "auth-form-sign-up-name");
    const password = canvas.getByLabelText("Password");
    await expect(password).toHaveAttribute("autocomplete", "new-password");
    await expect(password).toHaveAttribute("id", "auth-form-sign-up-password");
    await expect(password).toHaveAttribute("minlength", "8");
    await expect(password).not.toHaveAttribute("maxlength");
    await expect(password).toHaveAttribute("passwordrules", "minlength: 8;");
    await expect(canvas.getByText("Use at least 8 characters.")).toBeVisible();
    await userEvent.type(canvas.getByRole("textbox", { name: "Name" }), "Alex");
    await userEvent.type(canvas.getByRole("textbox", { name: "Email" }), "alex@example.com");
    await userEvent.type(canvas.getByLabelText("Password"), "secret-password");
    await userEvent.click(canvas.getByRole("button", { name: "Create an account" }));
    await expect(args.onSubmit).toHaveBeenCalledWith({
      email: "alex@example.com",
      password: "secret-password",
      name: "Alex",
    });
  },
};
export const SignUpPasswordLimits: Story = {
  args: { mode: "sign-up", passwordMinLength: 12, passwordMaxLength: 64, idPrefix: "invite" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const password = canvas.getByLabelText("Password");
    await expect(password).toHaveAttribute("minlength", "12");
    await expect(password).toHaveAttribute("maxlength", "64");
    await expect(password).toHaveAttribute("passwordrules", "minlength: 12; maxlength: 64;");
    await expect(password).toHaveAttribute("id", "invite-sign-up-password");
    await expect(canvas.getByRole("form", { name: "Create an account" })).toHaveAttribute("id", "invite-sign-up");
    await expect(canvas.getByText("Use at least 12 characters.")).toBeVisible();
  },
};
export const ResetPassword: Story = {
  args: { mode: "reset-password" },
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByLabelText("Password")).not.toBeInTheDocument();
    await expect(canvas.getByRole("textbox", { name: "Email" })).toHaveAttribute("autocomplete", "username");
    await expect(canvas.getByRole("textbox", { name: "Email" })).toHaveAttribute(
      "id",
      "auth-form-reset-password-email",
    );
    await userEvent.type(canvas.getByRole("textbox", { name: "Email" }), "alex@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "Send reset link" }));
    await expect(args.onSubmit).toHaveBeenCalledWith({ email: "alex@example.com", password: "", name: "" });
  },
};
export const ServerError: Story = {
  args: { onSubmit: fn(() => Promise.reject(new Error("Invalid credentials"))) },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox", { name: "Email" }), "alex@example.com");
    await userEvent.type(canvas.getByLabelText("Password"), "wrong");
    await userEvent.click(canvas.getByRole("button", { name: "Sign in" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Invalid credentials");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Sign in" })).toBeEnabled());
  },
};
export const Disabled: Story = {
  args: {
    disabled: true,
    footer: (
      <ButtonLink href="#terms" size="inline" variant="link" className="underline">
        Terms of service
      </ButtonLink>
    ),
    alternativeActions: (
      <ButtonLink href="#provider" variant="outline" className="self-start">
        <LogInIcon aria-hidden="true" data-icon="inline-start" />
        Continue with provider
      </ButtonLink>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const provider = canvas.getByRole("link", { name: "Continue with provider" });
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Sign in" })).toBeDisabled();
    const footer = canvas.getByRole("link", { name: "Terms of service" });
    await expect(footer).toHaveAttribute("href", "#terms");
    await expect(getComputedStyle(footer).textDecorationLine).toBe("underline");
    await userEvent.tab();
    await expect(provider).toHaveFocus();
    await userEvent.tab();
    await expect(footer).toHaveFocus();
  },
};
