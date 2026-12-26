# ToolFallbackRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/ToolFallbackRoot
Source: src/components/stories/assistant-ui/native/tools-approvals/ToolFallbackRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/tools-approvals/ToolFallbackRoot.stories.tsx)

## Public imports

```tsx
import { ToolFallbackRoot } from "@alexgorbatchev/shadcn/assistant-ui/native/tool-fallback-root";
import { Thread } from "@alexgorbatchev/shadcn/assistant-ui/native/thread";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  // Whether the collapsible panel is initially open.
  // 
  // To render a controlled collapsible, use the `open` prop instead.
  defaultOpen?: boolean;
  onOpenChange?: ((open: boolean) => void);
  open?: boolean;
}
```

## Default component

```tsx
ToolFallbackRoot
```

## Default render

```tsx
() => (<NativeRuntimeFixture initialMessages={fixture_toolCallMessages}>
      <Thread autoFocus={false}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### InspectToolResult

```tsx
{}
```

### Running

```tsx
{
    render: () => <ToolFallbackFixture status={{ type: "running" }} argsText="Inspect the workspace" durationMs={500}/>
}
```

### Waiting

```tsx
{
    render: () => (<ToolFallbackFixture status={{ type: "requires-action", reason: "tool-calls" }} result="Waiting for review" durationMs={1500}/>)
}
```

### Cancelled

```tsx
{
    render: () => (<ToolFallbackFixture status={{ type: "incomplete", reason: "cancelled", error: "Cancelled by operator" }} durationMs={12000}/>)
}
```

### Failed

```tsx
{
    render: () => (<ToolFallbackFixture status={{ type: "incomplete", reason: "error", error: new Error("Inspection failed") }} durationMs={61000}/>)
}
```

### Queued

```tsx
{
    render: () => <ToolFallbackFixture responseDeliveryStatus="queued"/>
}
```

### FailedWithoutDetails

```tsx
{
    render: () => <ToolFallbackFixture status={{ type: "incomplete", reason: "error", error: null }}/>
}
```
