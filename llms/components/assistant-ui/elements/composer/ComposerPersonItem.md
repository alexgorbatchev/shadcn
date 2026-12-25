# ComposerPersonItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerPersonItem
Source: src/components/stories/assistant-ui/elements/composer/ComposerPersonItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/ComposerPersonItem.stories.tsx)

## Public imports

```tsx
import { ComposerPersonItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-person-item";
```

## React example

```tsx
import { ComposerPersonItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-person-item";

export function Example() {
  return <ComposerPersonItem person={{ name: "Alex", role: "human" }} active />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  active: boolean;
  person: IComposerPerson;
}
```

## Default component

```tsx
ComposerPersonItem
```

## Default args

```tsx
{ person: fixture_composerPerson, active: false, onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Agent

```tsx
{}
```

### Human

```tsx
{
    args: { person: { name: "Alex", role: "human" }, active: true }
}
```
