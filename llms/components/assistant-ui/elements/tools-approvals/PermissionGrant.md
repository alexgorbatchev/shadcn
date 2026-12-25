# PermissionGrant

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/PermissionGrant
Source: src/components/stories/assistant-ui/elements/tools-approvals/PermissionGrant.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/tools-approvals/PermissionGrant.stories.tsx)

## Public imports

```tsx
import { PermissionGrant } from "@alexgorbatchev/shadcn/assistant-ui/permission-grant";
```

## React example

```tsx
import { PermissionGrant } from "@alexgorbatchev/shadcn/assistant-ui/permission-grant";

export function Example() {
  return (
    <PermissionGrant
      capability="Read project files"
      requester="Research agent"
      reach={["Project source files"]}
      scope="pending"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  capability: string;
  reach: readonly string[];
  requester: string;
  scope: GrantScope | "pending";
  onGrant?: ((scope: GrantScope) => void);
}
```

## Default component

```tsx
PermissionGrant
```

## Default render

```tsx
(args) => <PermissionGrant {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        capability: "Read project files",
        requester: "Research agent",
        reach: ["Project source files"],
        scope: "pending",
        onGrant: fn(),
    }
}
```

### Session

```tsx
{
    args: { ...Default.args, scope: "session" }
}
```

### Always

```tsx
{
    args: { ...Default.args, scope: "always" }
}
```

### Denied

```tsx
{
    args: { ...Default.args, scope: "denied" }
}
```

### PendingReadOnly

```tsx
{
    args: { ...Default.args, onGrant: undefined }
}
```

### LightTheme

```tsx
{
    args: {
        capability: "Read project files",
        requester: "Research agent",
        reach: ["Project source files"],
        scope: "pending",
        onGrant: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        capability: "Read project files",
        requester: "Research agent",
        reach: ["Project source files"],
        scope: "pending",
        onGrant: fn(),
    },
    globals: { theme: "dark" }
}
```
