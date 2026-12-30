# ToolGroup

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/ToolGroup
Source: src/components/stories/assistant-ui/native/tools-approvals/ToolGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/tools-approvals/ToolGroup.stories.tsx)

## Public imports

```tsx
import { ToolGroupRoot, ToolGroupTrigger, ToolGroupContent } from "@alexgorbatchev/shadcn/assistant-ui/native/tool-group";
```

## Supporting imports

```tsx
import { ThreadPrimitive } from "@assistant-ui/react";
import { SearchIcon } from "lucide-react";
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
  variant?: "outline" | "ghost" | "line" | "muted" | null;
}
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

### LineWithLabel

```tsx
{
    args: { variant: "line" },
    render: (args) => (<NativeRuntimeFixture>
      <ThreadPrimitive.Root>
        <ThreadPrimitive.Viewport>
          <div data-testid="reply" style={{ width: 280 }} className="px-2">
            <ToolGroupRoot {...args}>
              <ToolGroupTrigger count={14} icon={<SearchIcon />} label="Checked 9 searches, 2 pages, 3 places and the forecast"/>
              <ToolGroupContent>night markets Oakland</ToolGroupContent>
            </ToolGroupRoot>
            <p>Start at the night market.</p>
          </div>
        </ThreadPrimitive.Viewport>
      </ThreadPrimitive.Root>
    </NativeRuntimeFixture>)
}
```
