# PageMessage

Story: @alexgorbatchev/shadcn/components/feedback/PageMessage
Source: src/components/stories/feedback/PageMessage.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/PageMessage.stories.tsx)

## Public imports

```tsx
import { Button, PageMessage } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { RotateCcwIcon } from "lucide-react";
```

## Default component

```tsx
PageMessage
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        title: "Unable to connect",
        description: "Open the application using its configured web address.",
    }
}
```

### WithAction

```tsx
{
    args: {
        ...Default.args,
        children: (<Button onClick={retry}>
        <RotateCcwIcon data-icon="inline-start"/>
        Retry
      </Button>),
    }
}
```

### TitleOnly

```tsx
{
    args: { title: "Nothing here yet" }
}
```
