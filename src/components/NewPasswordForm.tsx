import { useState, type FormEvent, type ReactElement } from "react";
import { CheckIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import { passwordRules } from "../utils/passwordRules.js";
import { Alert, AlertDescription, AlertTitle } from "./Alert.js";
import { Button } from "./Button.js";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "./Field.js";
import { Input } from "./Input.js";

type NewPasswordFormValues = {
  /** The current password, or an empty string when `requireCurrentPassword` is off. */
  currentPassword: string;
  password: string;
};
type NewPasswordFormProps = IDensityProps & {
  /** The account's login email. It renders as a visible read-only field so password managers save the right login. */
  username: string;
  /** Ask for the current password first, as a change-password form does. */
  requireCurrentPassword?: boolean;
  /** Shortest password the server accepts; the browser enforces it and password generators follow it. */
  minLength?: number;
  /** Longest password the server accepts; the browser enforces it and password generators follow it. */
  maxLength?: number;
  /** Accessible name of the form. Defaults to "Change password" or "Set password". */
  label?: string;
  /** Submit button text. Defaults to the form label. */
  submitLabel?: string;
  /** Receives the passwords once both new-password fields match. Rejecting shows the error message. */
  onSubmit: (values: NewPasswordFormValues) => void | Promise<void>;
  /** Stable prefix for the form's and fields' ids and names. Use a distinct prefix for each form on a page. */
  idPrefix?: string;
  disabled?: boolean;
};

/** Sets or changes the password of a known account, such as from an invite link, a reset link, or a profile page. */
function NewPasswordForm({
  username,
  requireCurrentPassword = false,
  minLength = 8,
  maxLength,
  label,
  submitLabel,
  onSubmit,
  idPrefix = "new-password-form",
  disabled = false,
  density,
}: NewPasswordFormProps): ReactElement {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [isMismatched, setIsMismatched] = useState(false);
  const formLabel = label ?? (requireCurrentPassword ? "Change password" : "Set password");
  const isBusy = disabled || pending;
  const ids = {
    username: `${idPrefix}-username`,
    currentPassword: `${idPrefix}-current-password`,
    password: `${idPrefix}-new-password`,
    confirmation: `${idPrefix}-confirm-password`,
    hint: `${idPrefix}-new-password-hint`,
    mismatch: `${idPrefix}-confirm-password-error`,
  };

  async function submit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get(ids.password) ?? "");
    setError("");
    if (password !== String(data.get(ids.confirmation) ?? "")) {
      setIsMismatched(true);
      return;
    }
    setIsMismatched(false);
    setPending(true);
    try {
      await onSubmit({ currentPassword: String(data.get(ids.currentPassword) ?? ""), password });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to submit. Please try again.");
    } finally {
      setPending(false);
    }
  }

  const newPasswordProps = {
    type: "password",
    autoComplete: "new-password",
    minLength,
    maxLength,
    required: true,
    disabled: isBusy,
    onChange: () => setIsMismatched(false),
    ...passwordRules(minLength, maxLength),
  };

  return (
    <form id={idPrefix} name={idPrefix} method="post" onSubmit={submit} aria-label={formLabel} aria-busy={pending}>
      <FieldGroup density={density}>
        <Field data-disabled={isBusy}>
          <FieldLabel htmlFor={ids.username}>Email</FieldLabel>
          <Input
            id={ids.username}
            name="username"
            type="email"
            autoComplete="username"
            value={username}
            readOnly
            disabled={isBusy}
          />
        </Field>
        {requireCurrentPassword && (
          <Field data-disabled={isBusy}>
            <FieldLabel htmlFor={ids.currentPassword}>Current password</FieldLabel>
            <Input
              id={ids.currentPassword}
              name={ids.currentPassword}
              type="password"
              autoComplete="current-password"
              required
              disabled={isBusy}
            />
          </Field>
        )}
        <Field data-disabled={isBusy}>
          <FieldLabel htmlFor={ids.password}>New password</FieldLabel>
          <Input id={ids.password} name={ids.password} aria-describedby={ids.hint} {...newPasswordProps} />
          <FieldDescription id={ids.hint}>Use at least {minLength} characters.</FieldDescription>
        </Field>
        <Field data-disabled={isBusy} data-invalid={isMismatched || undefined}>
          <FieldLabel htmlFor={ids.confirmation}>Repeat the password</FieldLabel>
          <Input
            id={ids.confirmation}
            name={ids.confirmation}
            aria-invalid={isMismatched || undefined}
            aria-describedby={isMismatched ? ids.mismatch : undefined}
            {...newPasswordProps}
          />
          {isMismatched && <FieldError id={ids.mismatch}>The passwords do not match</FieldError>}
        </Field>
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Request failed</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Button type="submit" disabled={disabled} loading={pending}>
          <CheckIcon aria-hidden="true" data-icon="inline-start" />
          {submitLabel ?? formLabel}
        </Button>
      </FieldGroup>
    </form>
  );
}

export { NewPasswordForm };
export type { NewPasswordFormProps, NewPasswordFormValues };
