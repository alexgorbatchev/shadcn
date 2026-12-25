# ThreadListSidebar

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/conversations/ThreadListSidebar
Source: src/components/stories/assistant-ui/native/conversations/ThreadListSidebar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/native/conversations/ThreadListSidebar.stories.tsx)

## Public imports

```tsx
import { SidebarProvider } from "@alexgorbatchev/shadcn";
import { ThreadListSidebar } from "@alexgorbatchev/shadcn/assistant-ui/native/thread-list-sidebar";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  collapsible?: "icon" | "none" | "offcanvas";
  density?: Density;
  position?: "viewport" | "container";
  side?: "left" | "right";
  style?: SidebarStyle;
  variant?: "sidebar" | "floating" | "inset";
}
```

## Default component

```tsx
ThreadListSidebar
```

## Default args

```tsx
{ collapsible: "none" }
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture>
      <SidebarProvider>
        <ThreadListSidebar {...args}/>
      </SidebarProvider>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Navigation

```tsx
{}
```
