# FileUpload

Story: @alexgorbatchev/shadcn/components/forms/FileUpload
Source: src/components/stories/forms/FileUpload.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/forms/FileUpload.stories.tsx)

## Public imports

```tsx
import { FileUpload } from "@alexgorbatchev/shadcn/file-upload";
```

## React example

```tsx
import { FileUpload } from "@alexgorbatchev/shadcn/file-upload";

export function Example() {
  return (
    <FileUpload
      label="Attachments"
      description="Text files, up to 10 bytes each."
      accept={{ "text/plain": [".txt"] }}
      maxSize={10}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  analytics?: false | IAnalyticsOptions;
  children?: ReactNode;
  density?: Density;
  description?: ReactNode;
  name?: string;
}
```

## Default component

```tsx
FileUpload
```

## Default args

```tsx
{
    label: "Attachments",
    description: "Text files, up to 10 bytes each.",
    accept: { "text/plain": [".txt"] },
    maxSize: 10,
    onDrop: fn(),
    onDropRejected: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Rejected

```tsx
{}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
