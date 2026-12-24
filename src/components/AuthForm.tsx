import { useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import { LogInIcon, MailIcon, UserPlusIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./Card.js";
import { Field, FieldGroup, FieldLabel, FieldDescription } from "./Field.js";
import { Input } from "./Input.js";
import { Button } from "./Button.js";
import { Alert, AlertTitle, AlertDescription } from "./Alert.js";
import { passwordRules } from "../utils/passwordRules.js";
type AuthFormMode = "sign-in" | "sign-up" | "reset-password";
const SUBMIT_ICONS: Record<AuthFormMode, typeof LogInIcon> = {
  "sign-in": LogInIcon,
  "sign-up": UserPlusIcon,
  "reset-password": MailIcon,
};
type AuthFormValues = {
  email: string;
  password: string;
  name: string;
};
type AuthFormProps = IDensityProps & {
  mode?: AuthFormMode;
  onSubmit: (values: AuthFormValues) => void | Promise<void>;
  footer?: ReactNode;
  alternativeActions?: ReactNode;
  disabled?: boolean;
  /** Shortest password accepted on sign-up; the browser enforces it and password generators follow it. */
  passwordMinLength?: number;
  /** Longest password accepted on sign-up; the browser enforces it and password generators follow it. */
  passwordMaxLength?: number;
  /** Stable prefix for the form's and fields' ids and names; each mode adds its own segment. */
  idPrefix?: string;
};
function AuthForm({
  mode = "sign-in",
  onSubmit,
  footer,
  alternativeActions,
  disabled = false,
  passwordMinLength = 8,
  passwordMaxLength,
  idPrefix = "auth-form",
  density,
}: AuthFormProps): ReactElement {
  const id = `${idPrefix}-${mode}`;
  const names = { name: `${id}-name`, email: `${id}-email`, password: `${id}-password` };
  const isSignUp = mode === "sign-up";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const isDisabled = disabled || pending;
  const SubmitIcon = SUBMIT_ICONS[mode];
  const title =
    mode === "sign-up" ? "Create an account" : mode === "reset-password" ? "Reset your password" : "Sign in";
  async function submit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setPending(true);
    try {
      await onSubmit({
        email: String(data.get(names.email) ?? ""),
        password: String(data.get(names.password) ?? ""),
        name: String(data.get(names.name) ?? ""),
      });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to submit. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <Card density={density}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {mode === "reset-password"
            ? "Enter your email to request a password reset."
            : "Enter your details to continue."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id={id} name={id} method="post" onSubmit={submit} aria-label={title} aria-busy={pending}>
          <FieldGroup>
            {isSignUp && (
              <Field data-disabled={isDisabled}>
                <FieldLabel htmlFor={names.name}>Name</FieldLabel>
                <Input id={names.name} name={names.name} autoComplete="name" required disabled={isDisabled} />
              </Field>
            )}
            <Field data-disabled={isDisabled}>
              <FieldLabel htmlFor={names.email}>Email</FieldLabel>
              <Input
                id={names.email}
                name={names.email}
                type="email"
                autoComplete="username"
                required
                disabled={isDisabled}
              />
            </Field>
            {mode !== "reset-password" && (
              <Field data-disabled={isDisabled}>
                <FieldLabel htmlFor={names.password}>Password</FieldLabel>
                <Input
                  id={names.password}
                  name={names.password}
                  type="password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  minLength={isSignUp ? passwordMinLength : undefined}
                  maxLength={isSignUp ? passwordMaxLength : undefined}
                  required
                  disabled={isDisabled}
                  {...(isSignUp ? passwordRules(passwordMinLength, passwordMaxLength) : {})}
                />
                {isSignUp && <FieldDescription>Use at least {passwordMinLength} characters.</FieldDescription>}
              </Field>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Request failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" disabled={disabled} loading={pending}>
              <SubmitIcon aria-hidden="true" data-icon="inline-start" />
              {mode === "reset-password" ? "Send reset link" : title}
            </Button>
            {alternativeActions}
          </FieldGroup>
        </form>
      </CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}
export { AuthForm };
export type { AuthFormProps, AuthFormMode, AuthFormValues };
