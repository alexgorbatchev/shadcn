# ActionBar

Story: @alexgorbatchev/shadcn/components/layout/ActionBar
Source: src/components/stories/layout/ActionBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/ActionBar.stories.tsx)

## Public imports

```tsx
import { ActionBar, ActionBarRow, Button } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
ActionBar
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AtRest

```tsx
{
    args: { progress: 7 / 11, role: "region", "aria-label": "Hand back Round 1", children: <Rows /> }
}
```

### OneRowWithoutWrapping

```tsx
{
    args: {
        children: (<ActionBarRow justify="between" align="end" wrap={false}>
        <span>7 of 11</span>
        <Button type="button">I’m done</Button>
      </ActionBarRow>),
    }
}
```

### ActionOnFirstRowOfWrappedStatus

```tsx
{
    args: {
        children: (<ActionBarRow justify="between" align="start" wrap={false}>
        <div data-testid="status" className="flex w-40 flex-wrap items-center gap-2">
          <Button type="button" variant="outline">
            7 of 11
          </Button>
          <Button type="button" variant="outline">
            Next unanswered
          </Button>
        </div>
        <Button type="button">I’m done</Button>
      </ActionBarRow>),
    }
}
```

### StuckToTheBottom

```tsx
{
    args: { sticky: true, stuck: true, surface: "card", progress: 2, children: <Rows /> },
    decorators: [
        (Story) => (<div data-testid="scroller" className="h-48 overflow-auto bg-card" data-scroll="intentional">
        <div className="h-96">Content above the bar</div>
        <Story />
      </div>),
    ]
}
```

### WithoutMeter

```tsx
{
    args: { progress: undefined, children: <Rows /> }
}
```
