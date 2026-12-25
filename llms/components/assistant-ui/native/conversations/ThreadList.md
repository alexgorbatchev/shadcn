# ThreadList

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/conversations/ThreadList
Source: src/components/stories/assistant-ui/native/conversations/ThreadList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/conversations/ThreadList.stories.tsx)

## Public imports

```tsx
import { ThreadList } from "@alexgorbatchev/shadcn/assistant-ui/native/thread-list";
import { Thread } from "@alexgorbatchev/shadcn/assistant-ui/native/thread";
```

## Default component

```tsx
ThreadList
```

## Default render

```tsx
() => (<NativeRuntimeFixture>
      <ThreadList />
      <Thread autoFocus={false}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### NewConversation

```tsx
{}
```

### RenameAndSearch

```tsx
{}
```

### Archive

```tsx
{}
```

### CancelRename

```tsx
{}
```

### RenameOnBlurAndIgnoreEmptyTitle

```tsx
{}
```

### DeleteConversation

```tsx
{}
```
