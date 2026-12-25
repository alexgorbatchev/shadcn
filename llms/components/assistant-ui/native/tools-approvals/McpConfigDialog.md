# McpConfigDialog

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/McpConfigDialog
Source: src/components/stories/assistant-ui/native/tools-approvals/McpConfigDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/tools-approvals/McpConfigDialog.stories.tsx)

## Public imports

```tsx
import { McpConfigDialog } from "@alexgorbatchev/shadcn/assistant-ui/native/mcp-config-dialog";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Trigger element. Defaults to a ghost button with a plug icon.
  children?: ReactNode;
}
```

## Default component

```tsx
McpConfigDialog
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture config={fixture_mcpConfig}>
      <McpConfigDialog {...args}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### CancelForm

```tsx
{}
```

### AuthFields

```tsx
{}
```

### Validation

```tsx
{}
```

### AddAndRemove

```tsx
{}
```
