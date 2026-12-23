# WorkspaceSwitcher

Story: @alexgorbatchev/shadcn/components/navigation/WorkspaceSwitcher
Source: src/components/stories/navigation/WorkspaceSwitcher.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/WorkspaceSwitcher.stories.tsx)

## Public imports

```tsx
import { WorkspaceSwitcher } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
WorkspaceSwitcher
```

## Default args

```tsx
{
    workspaces: [
        { value: "personal", label: "Personal" },
        { value: "team", label: "Team" },
    ],
    onValueChange: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
