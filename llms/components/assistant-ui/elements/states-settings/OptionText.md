# OptionText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/OptionText
Source: src/components/stories/assistant-ui/elements/states-settings/OptionText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/OptionText.stories.tsx)

## Public imports

```tsx
import { OptionText } from "@alexgorbatchev/shadcn/assistant-ui/option-text";
```

## React example

```tsx
import { OptionText } from "@alexgorbatchev/shadcn/assistant-ui/option-text";

export function Example() {
  return <OptionText option={{ id: "compact", label: "Compact" }} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  option: IOptionListOption;
  isPadded?: boolean;
  isReadOnly?: boolean;
}
```

## Default component

```tsx
OptionText
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Label

```tsx
{
    args: { option: { id: "compact", label: "Compact" } }
}
```

### WithDescription

```tsx
{
    args: { option: { id: "compact", label: "Compact", description: "Keep the page visible" }, isPadded: true }
}
```
