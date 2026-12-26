# EmailCodeAuthForm

EmailCodeAuthForm is passwordless sign-in in two steps. Import it from `@alexgorbatchev/shadcn/input-otp`. The email step calls `onRequestCode(email)`; when it resolves, the code step shows an InputOTP for a numeric code of `codeLength` digits (default 6) with one-time-code autofill. Completing the code or pressing Verify calls `onVerifyCode(email, code)` once. Resend code calls `onRequestCode` again and announces the new code; Use a different email returns to the first step. Rejected promises show their message and keep the current step; buttons show pending state while a handler runs. Both steps are `method="post"` forms whose ids and names stay stable across loads, built from `idPrefix` (default `email-code-auth-form`), and the email field uses `autocomplete="username"`. The consumer owns sending, verifying, rate limits, and navigation after success.

Story: @alexgorbatchev/shadcn/components/forms/EmailCodeAuthForm
Source: src/components/stories/forms/EmailCodeAuthForm.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/EmailCodeAuthForm.stories.tsx)

## Public imports

```tsx
import { ButtonLink } from "@alexgorbatchev/shadcn";
import { EmailCodeAuthForm } from "@alexgorbatchev/shadcn/input-otp";
```

## Supporting imports

```tsx
import { LogInIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Sends a code to the address. Rejecting keeps the email step and shows the error message.
  onRequestCode: (email: string) => void | Promise<void>;
  // Verifies the code for the address. Rejecting keeps the code step and shows the error message.
  onVerifyCode: (email: string, code: string) => void | Promise<void>;
  // Other sign-in methods below the email step, such as an OAuth provider link.
  alternativeActions?: ReactNode;
  // Number of digits in the code.
  codeLength?: number;
  defaultEmail?: string;
  density?: Density;
  description?: ReactNode;
  disabled?: boolean;
  footer?: ReactNode;
  // Stable prefix for the forms' and fields' ids and names. Use a distinct prefix for each form on a page.
  idPrefix?: string;
  title?: string;
}
```

## Default component

```tsx
EmailCodeAuthForm
```

## Default args

```tsx
{ onRequestCode: fn(), onVerifyCode: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### RequestAndVerify

```tsx
{}
```

### FourDigitCode

```tsx
{
    args: { codeLength: 4, defaultEmail: "member@example.com" }
}
```

### PasteCode

```tsx
{}
```

### RequestFailure

```tsx
{
    args: { onRequestCode: fn(() => Promise.reject(new Error("This email cannot sign in."))) }
}
```

### VerifyFailure

```tsx
{
    args: { onVerifyCode: fn(() => Promise.reject("rejected")) }
}
```

### Resend

```tsx
{}
```

### NarrowActions

```tsx
{
    decorators: [
        (Story) => (<div className="w-72">
        <Story />
      </div>),
    ]
}
```

### ChangeEmail

```tsx
{}
```

### Pending

```tsx
{
    args: { onVerifyCode: fn(() => pendingVerification.promise) }
}
```

### Disabled

```tsx
{
    args: {
        disabled: true,
        title: "Join the workspace",
        description: "Use the address your invitation was sent to.",
        footer: (<ButtonLink href="#help" size="inline" variant="link" className="underline">
        Need help?
      </ButtonLink>),
        alternativeActions: (<ButtonLink href="#provider" variant="outline" className="self-start">
        <LogInIcon aria-hidden="true" data-icon="inline-start"/>
        Continue with provider
      </ButtonLink>),
    }
}
```
