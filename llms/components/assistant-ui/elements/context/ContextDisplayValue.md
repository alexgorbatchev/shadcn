# ContextDisplayValue

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayValue
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayValue.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/context/ContextDisplayValue.stories.tsx)

## Public imports

```tsx
import { ContextDisplayValue, ContextDisplayRoot } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ContextDisplayValue
```

## Default args

```tsx
{ variant: "text" }
```

## Default render

```tsx
(args) => (<ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 7500 }}>
      <ContextDisplayValue {...args}/>
    </ContextDisplayRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Text

```tsx
{}
```

### Ring

```tsx
{
    args: { variant: "ring" }
}
```

### Bar

```tsx
{
    args: { variant: "bar" }
}
```
