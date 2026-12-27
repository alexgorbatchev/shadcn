# SearchField

Story: @alexgorbatchev/shadcn/components/forms/SearchField
Source: src/components/stories/forms/SearchField.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/SearchField.stories.tsx)

## Public imports

```tsx
import { SearchField } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Names the field, such as "Search threads".
  label: string;
  // Called with the new text, and with an empty string when it is cleared.
  onValueChange: (value: string) => void;
  value: string;
  analytics?: false | IAnalyticsOptions;
  // Classes of the whole field, such as its width.
  className?: string;
  // Names the button that empties the field; defaults to "Clear search".
  clearLabel?: string;
  density?: Density;
}
```

## Default component

```tsx
SearchField
```

## Default args

```tsx
{ label: "Search threads", placeholder: "Search threads", value: "", className: "w-72" }
```

## Default render

```tsx
function Render({ value: initialValue, ...args }) {
    const [value, setValue] = useState(initialValue);
    return (<div className="flex flex-col items-start gap-4">
        <SearchField {...args} value={value} onValueChange={setValue}/>
        <output aria-label="Query">{value}</output>
      </div>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Filled

```tsx
{
    args: { value: "roadmap", clearLabel: "Clear filter" }
}
```

### Disabled

```tsx
{
    args: { value: "roadmap", disabled: true }
}
```

### ReadOnly

```tsx
{
    args: { value: "roadmap", readOnly: true }
}
```
