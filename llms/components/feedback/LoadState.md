# LoadState

Story: @alexgorbatchev/shadcn/components/feedback/LoadState
Source: src/components/stories/feedback/LoadState.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/feedback/LoadState.stories.tsx)

## Public imports

```tsx
import { LoadState, type ILoadStateProps, Skeleton } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: (data: Data) => ReactNode;
  // What is loading, in lower case as it reads in a sentence, such as "jobs".
  label: string;
  state: ILoadable<Data>;
  // Words a failure for the reader. Without it, only the title shows, so an internal message never leaks.
  describeError?: ((error: unknown) => ReactNode);
  // Shown before the first data arrives, such as skeletons shaped like it. A centred spinner by default.
  loading?: ReactNode;
}
```

## Default component

```tsx
LoadState
```

## Default args

```tsx
{
    label: "jobs",
    children: (names) => (<ul aria-label="Jobs" className="text-sm">
        {names.map((name) => (<li key={name}>{name}</li>))}
      </ul>),
}
```

## Default render

```tsx
(args) => <JobsLoadState {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Loading

```tsx
{
    args: { state: { data: undefined, error: null, isFetching: true } }
}
```

### LoadingWithSkeletons

```tsx
{
    args: {
        state: { data: undefined, error: null, isFetching: true },
        loading: (<div role="status" aria-label="Loading jobs" className="flex flex-col gap-2">
        <Skeleton className="h-4 w-40"/>
        <Skeleton className="h-4 w-32"/>
        <Skeleton className="h-4 w-36"/>
      </div>),
    }
}
```

### Failed

```tsx
{
    args: { state: { data: undefined, error: new Error("connect ECONNREFUSED"), refetch: fn() } }
}
```

### FailedWithReason

```tsx
{
    args: {
        state: { data: undefined, error: new Error("Your session has ended. Sign in again.") },
        describeError: (error) => (error instanceof Error ? error.message : undefined),
    }
}
```

### Loaded

```tsx
{
    args: { state: { data: jobs, error: null } }
}
```

### RefreshFailed

```tsx
{
    args: { state: { data: jobs, error: new Error("timeout"), isFetching: true, refetch: fn() } }
}
```
