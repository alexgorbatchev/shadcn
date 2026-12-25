# NewPasswordForm

NewPasswordForm sets or changes the password of an account the app already knows: an invite or set-password link, a reset link, or a profile change-password section. It renders a bare `<form method="post">` for your own layout, such as a Card. The account's `username` shows as a visible read-only Email field with `autocomplete="username"`, so password managers save the new password under the right login. `requireCurrentPassword` adds a Current password field (`current-password`) first. New password and Repeat the password both use `autocomplete="new-password"`, and `minLength` (default 8) and `maxLength` set their `minlength`, `maxlength`, and `passwordrules`, so generated passwords pass; use the limits your server enforces. Ids and names stay stable across loads, built from `idPrefix` (default `new-password-form`); give each form on a page its own prefix. Differing passwords show The passwords do not match without calling `onSubmit({ currentPassword, password })`. While it runs the fields are disabled and the button shows a spinner; a rejected promise shows its message and re-enables the form. After success the form stays as it is: navigate away to finish.

Story: @alexgorbatchev/shadcn/components/forms/NewPasswordForm
Source: src/components/stories/forms/NewPasswordForm.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/NewPasswordForm.stories.tsx)

## Public imports

```tsx
import { NewPasswordForm } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Receives the passwords once both new-password fields match. Rejecting shows the error message.
  onSubmit: (values: NewPasswordFormValues) => void | Promise<void>;
  // The account's login email. It renders as a visible read-only field so password managers save the right login.
  username: string;
  density?: Density;
  disabled?: boolean;
  // Stable prefix for the form's and fields' ids and names. Use a distinct prefix for each form on a page.
  idPrefix?: string;
  // Accessible name of the form. Defaults to "Change password" or "Set password".
  label?: string;
  // Longest password the server accepts; the browser enforces it and password generators follow it.
  maxLength?: number;
  // Shortest password the server accepts; the browser enforces it and password generators follow it.
  minLength?: number;
  // Ask for the current password first, as a change-password form does.
  requireCurrentPassword?: boolean;
  // Submit button text. Defaults to the form label.
  submitLabel?: string;
}
```

## Default component

```tsx
NewPasswordForm
```

## Default args

```tsx
{ username: "member@example.com", onSubmit: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SetPassword

```tsx
{}
```

### ChangePassword

```tsx
{
    args: { requireCurrentPassword: true, idPrefix: "profile-password" }
}
```

### PasswordLimits

```tsx
{
    args: { minLength: 12, maxLength: 64, submitLabel: "Save password", label: "Choose a password" }
}
```

### Mismatch

```tsx
{}
```

### Pending

```tsx
{
    args: { onSubmit: fn(() => pendingSubmit.promise) }
}
```

### SubmitFailure

```tsx
{
    args: { onSubmit: fn(() => Promise.reject(new Error("This link has expired."))) }
}
```

### UnknownFailure

```tsx
{
    args: { onSubmit: fn(() => Promise.reject("rejected")) }
}
```

### Disabled

```tsx
{
    args: { disabled: true, density: "compact" }
}
```
