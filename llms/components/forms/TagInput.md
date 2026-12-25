# TagInput

Story: @alexgorbatchev/shadcn/components/forms/TagInput
Source: src/components/stories/forms/TagInput.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/forms/TagInput.stories.tsx)

## Public imports

```tsx
import { TagInput } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { TagInput } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <TagInput
      label="Project tags"
      options={["Design", "Engineering", "Research"]}
      defaultValue={["Design"]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  options: readonly string[];
  defaultValue?: string[];
  density?: Density;
  disabled?: boolean;
  name?: string;
  onValueChange?: ((value: string[], eventDetails: ComboboxRoot.ChangeEventDetails) => void);
  placeholder?: string;
  value?: string[];
}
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
