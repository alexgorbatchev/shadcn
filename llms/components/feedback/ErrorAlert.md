# ErrorAlert

Story: @alexgorbatchev/shadcn/components/feedback/ErrorAlert
Source: src/components/stories/feedback/ErrorAlert.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/ErrorAlert.stories.tsx)

## Public imports

```tsx
import { ErrorAlert } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { ErrorAlert } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <ErrorAlert title="Could not load jobs">
      The server did not answer. Check that it is running.
    </ErrorAlert>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // What failed, such as "Could not load jobs".
  title: ReactNode;
  appearance?: "outline" | "tint" | "solid" | null;
  // Why, or what to do about it, in the reader's terms.
  children?: ReactNode;
  density?: Density;
  // Keeps the message in place and the button busy while the retry runs.
  isRetrying?: boolean;
  // Offers a retry button when given.
  onRetry?: (() => void);
  retryLabel?: string;
}
```

## Default component

```tsx
ErrorAlert
```

## Default args

```tsx
{ title: "Could not load jobs", children: "The server did not answer. Check that it is running." }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### WithRetry

```tsx
{
    args: { onRetry: fn() }
}
```

### Retrying

```tsx
{
    args: { onRetry: fn(), isRetrying: true }
}
```

### RetryKeepsItsSize

```tsx
{
    args: { onRetry: fn() },
    render: (args) => (<div className="flex flex-col gap-4">
      <ErrorAlert {...args}/>
      <ErrorAlert {...args} isRetrying/>
    </div>)
}
```

### MessageOnly

```tsx
{
    args: { title: "This link has expired", children: undefined }
}
```

### Compact

```tsx
{
    args: { onRetry: fn(), density: "compact" }
}
```
