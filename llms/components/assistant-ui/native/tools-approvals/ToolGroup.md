# ToolGroup

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/ToolGroup
Source: src/components/stories/assistant-ui/native/tools-approvals/ToolGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/tools-approvals/ToolGroup.stories.tsx)

## Public imports

```tsx
import { ToolGroupRoot, ToolGroupTrigger, ToolGroupContent } from "@alexgorbatchev/shadcn/assistant-ui/native";
```

## Supporting imports

```tsx
import { ThreadPrimitive } from "@assistant-ui/react";
```

## Default component

```tsx
ToolGroupRoot
```

## Default args

```tsx
{ onOpenChange: fn() }
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture>
      <ThreadPrimitive.Root>
        <ThreadPrimitive.Viewport>
          <ToolGroupRoot {...args}>
            <ToolGroupTrigger count={2}/>
            <ToolGroupContent>Inspected documentation and service status.</ToolGroupContent>
          </ToolGroupRoot>
        </ThreadPrimitive.Viewport>
      </ThreadPrimitive.Root>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Disclosure

```tsx
{}
```

### ControlledOpen

```tsx
{
    args: { open: true, variant: "muted" }
}
```
