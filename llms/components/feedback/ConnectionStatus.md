# ConnectionStatus

ConnectionStatus says whether live updates are arriving. Pass the `state` that `useReconnectingStream` from `@alexgorbatchev/shadcn/reconnecting-stream` returns, and its `retry` as `onRetry` to offer an immediate attempt while the connection is down. `labels` replaces the wording of any state. Changes are announced politely.

Story: @alexgorbatchev/shadcn/components/feedback/ConnectionStatus
Source: src/components/stories/feedback/ConnectionStatus.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/feedback/ConnectionStatus.stories.tsx)

## Public imports

```tsx
import { ConnectionStatus } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { ConnectionStatus } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <ConnectionStatus state="idle" />
      <ConnectionStatus state="connecting" />
      <ConnectionStatus state="open" />
      <ConnectionStatus state="reconnecting" />
      <ConnectionStatus state="ended" />
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The state of the connection, such as `useReconnectingStream` reports.
  state: StreamState;
  density?: Density;
  // Replaces the wording of the states named, such as `{ open: "Live" }`.
  labels?: Partial<Readonly<Record<StreamState, string>>>;
  // Offers "Retry now" while the connection is down.
  onRetry?: (() => void);
}
```

## Default component

```tsx
ConnectionStatus
```

## Story controls

```tsx
{
    state: { control: "select", options: ["idle", "connecting", "open", "reconnecting", "ended"] },
}
```

## Default args

```tsx
{ state: "open" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### States

```tsx
{
    render: () => (<div className="flex flex-col items-start gap-3">
      <ConnectionStatus state="idle"/>
      <ConnectionStatus state="connecting"/>
      <ConnectionStatus state="open"/>
      <ConnectionStatus state="reconnecting"/>
      <ConnectionStatus state="ended"/>
    </div>)
}
```

### WithRetry

```tsx
{
    args: { state: "reconnecting", onRetry: fn() }
}
```

### RetryHiddenWhileConnected

```tsx
{
    args: { state: "open", onRetry: fn() }
}
```

### CustomLabels

```tsx
{
    args: { state: "open", labels: { open: "Live" } }
}
```
