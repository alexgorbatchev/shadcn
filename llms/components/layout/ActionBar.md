# ActionBar

Story: @alexgorbatchev/shadcn/components/layout/ActionBar
Source: src/components/stories/layout/ActionBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/ActionBar.stories.tsx)

## Public imports

```tsx
import { ActionBar, ActionBarRow, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { ArrowRightIcon, CheckIcon } from "lucide-react";
```

## React example

```tsx
import { ActionBarRow, Button, ActionBar } from "@alexgorbatchev/shadcn";
import { CheckIcon } from "lucide-react";

export function Example() {
  return (
    <ActionBar>
      <ActionBarRow justify="between" align="end" wrap={false}>
        <span>7 of 11</span>
        <Button type="button">
          <CheckIcon data-icon="inline-start" />
          I’m done
        </Button>
      </ActionBarRow>
    </ActionBar>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // A decorative meter along the bar's top edge, from 0 to 1. It is hidden from assistive technology: state the value in
  // text, because screen readers report progress changes on their own.
  progress?: number;
  // Sticks the bar to the bottom of its scrolling container while the content it ends continues below the visible area;
  // where the content ends, the bar rests in place.
  sticky?: boolean;
  // Set while the bar is stuck, for its compact form: tighter spacing and no resting top padding.
  stuck?: boolean;
  // The surface the bar covers while stuck, so content scrolling under it stays hidden.
  surface?: "card" | "background";
}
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
        <Button type="button">
          <CheckIcon data-icon="inline-start"/>
          I’m done
        </Button>
      </ActionBarRow>),
    }
}
```

### ActionOnFirstRowOfWrappedStatus

```tsx
{
    args: {
        children: (<ActionBarRow justify="between" align="start" wrap={false}>
        <div data-testid="status" className="flex w-40 min-w-0 flex-wrap items-center gap-2">
          <Button type="button" variant="outline">
            7 of 11
          </Button>
          <Button type="button" variant="outline" size="content" className="max-w-full">
            <ArrowRightIcon data-icon="inline-start" className="rtl:rotate-180"/>
            Next unanswered
          </Button>
        </div>
        <Button type="button">
          <CheckIcon data-icon="inline-start"/>
          I’m done
        </Button>
      </ActionBarRow>),
    }
}
```

### StuckToTheBottom

```tsx
{
    args: { sticky: true, stuck: true, surface: "card", progress: 2, children: <Rows /> },
    decorators: [
        (Story) => (<div data-testid="scroller" className="h-48 overflow-auto bg-card px-panel" data-scroll="intentional">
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
