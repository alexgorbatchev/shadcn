# TagInput

Story: @alexgorbatchev/shadcn/components/forms/TagInput
Source: src/components/stories/forms/TagInput.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/TagInput.stories.tsx)

## Public imports

```tsx
import { TagInput } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
TagInput
```

## Default args

```tsx
{
    label: "Project tags",
    options: ["Design", "Engineering", "Research"],
    defaultValue: ["Design"],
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
