# FollowupSuggestionsRow

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/composer/FollowupSuggestionsRow
Source: src/components/stories/assistant-ui/native/composer/FollowupSuggestionsRow.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/composer/FollowupSuggestionsRow.stories.tsx)

## Public imports

```tsx
import { ThreadFollowupSuggestions } from "@alexgorbatchev/shadcn/assistant-ui/native/followup-suggestions-row";
import { Thread } from "@alexgorbatchev/shadcn/assistant-ui/native/thread";
```

## Default component

```tsx
ThreadFollowupSuggestions
```

## Default render

```tsx
() => (<NativeRuntimeFixture options={{ adapters: { suggestion: fixture_suggestionAdapter } }}>
      <Thread autoFocus={false}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SendSuggestion

```tsx
{}
```
