# DirectiveText

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/text-formatting/DirectiveText
Source: src/components/stories/assistant-ui/native/text-formatting/DirectiveText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/text-formatting/DirectiveText.stories.tsx)

## Public imports

```tsx
import { DirectiveText } from "@alexgorbatchev/shadcn/assistant-ui/native/directive-text";
```

## Default component

```tsx
DirectiveText
```

## Default render

```tsx
() => (<MessageMetadataFixture messages={[{ role: "assistant", content: "Ask :agent[Reviewer]{name=review} about :file[src/main.ts] please." }]} components={{ Text: DirectiveText }}/>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Mentions

```tsx
{}
```

### PlainText

```tsx
{
    render: () => (<MessageMetadataFixture messages={[{ role: "assistant", content: "Literal :unknown[ and preserved text" }]} components={{ Text: DirectiveText }}/>)
}
```
