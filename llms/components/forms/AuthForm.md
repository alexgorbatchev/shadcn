# AuthForm

AuthForm is a carded sign-in, sign-up, or reset-password form that calls `onSubmit({ email, password, name })` and shows a rejected promise's message. Its markup follows password manager guidance: a `method="post"` form, `autocomplete="username"` on the email, `current-password` on sign-in and `new-password` on sign-up, and ids and names that stay stable across loads, built from `idPrefix` (default `auth-form`) and the mode, such as `auth-form-sign-up-email`. Give each AuthForm on a page its own `idPrefix`. On sign-up, `passwordMinLength` (default 8) and `passwordMaxLength` set `minlength`, `maxlength`, and `passwordrules` so generated passwords pass; use the limits your server enforces. To set a password for a known account, use NewPasswordForm.

Story: @alexgorbatchev/shadcn/components/forms/AuthForm
Source: src/components/stories/forms/AuthForm.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/AuthForm.stories.tsx)

## Public imports

```tsx
import { ButtonLink, AuthForm } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { LogInIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onSubmit: (values: AuthFormValues) => void | Promise<void>;
  alternativeActions?: ReactNode;
  density?: Density;
  disabled?: boolean;
  footer?: ReactNode;
  // Stable prefix for the form's and fields' ids and names; each mode adds its own segment.
  idPrefix?: string;
  mode?: AuthFormMode;
  // Longest password accepted on sign-up; the browser enforces it and password generators follow it.
  passwordMaxLength?: number;
  // Shortest password accepted on sign-up; the browser enforces it and password generators follow it.
  passwordMinLength?: number;
}
```

## Default component

```tsx
AuthForm
```

## Default args

```tsx
{ onSubmit: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SignIn

```tsx
{}
```

### SignUp

```tsx
{
    args: { mode: "sign-up" }
}
```

### SignUpPasswordLimits

```tsx
{
    args: { mode: "sign-up", passwordMinLength: 12, passwordMaxLength: 64, idPrefix: "invite" }
}
```

### ResetPassword

```tsx
{
    args: { mode: "reset-password" }
}
```

### ServerError

```tsx
{
    args: { onSubmit: fn(() => Promise.reject(new Error("Invalid credentials"))) }
}
```

### Disabled

```tsx
{
    args: {
        disabled: true,
        footer: (<ButtonLink href="#terms" size="inline" variant="link" className="underline">
        Terms of service
      </ButtonLink>),
        alternativeActions: (<ButtonLink href="#provider" variant="outline" className="self-start">
        <LogInIcon aria-hidden="true" data-icon="inline-start"/>
        Continue with provider
      </ButtonLink>),
    }
}
```
