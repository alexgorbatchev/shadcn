# ImagePicker

Story: @alexgorbatchev/shadcn/components/forms/ImagePicker
Source: src/components/stories/forms/ImagePicker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/ImagePicker.stories.tsx)

## Public imports

```tsx
import { ImagePicker } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  onClear: () => void;
  onFileChange: (file: File) => void;
  analytics?: false | IAnalyticsOptions;
  disabled?: boolean;
  file?: File | null;
  src?: string;
}
```

## Default component

```tsx
ImagePicker
```

## Default args

```tsx
{ src: fixture_avatarImage, label: "Cover artwork", onFileChange: fn(), onClear: fn() }
```

## Default render

```tsx
function Example(args): ReactElement {
    const [file, setFile] = useState<File | null>();
    return (<ImagePicker {...args} file={file} onFileChange={(file) => {
            setFile(file);
            args.onFileChange(file);
        }} onClear={() => {
            setFile(null);
            args.onClear();
        }}/>);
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
