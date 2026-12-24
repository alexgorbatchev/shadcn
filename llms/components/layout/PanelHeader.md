# PanelHeader

Story: @alexgorbatchev/shadcn/components/layout/PanelHeader
Source: src/components/stories/layout/PanelHeader.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/PanelHeader.stories.tsx)

## Public imports

```tsx
import { PanelHeader, Button, Tooltip, TooltipContent, TooltipTrigger, Kbd } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { MessageSquareIcon, SquareDashedIcon, XIcon } from "lucide-react";
```

## Default component

```tsx
PanelHeader
```

## Default args

```tsx
{
    title: "Comments",
    count: 3,
    actions: (<Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Close comments" aria-keyshortcuts="Escape" onClick={close}>
              <XIcon />
            </Button>}/>
        <TooltipContent>
          Close comments <Kbd>Esc</Kbd>
        </TooltipContent>
      </Tooltip>),
    toolbar: (<>
        <Button size="sm" onClick={commentOnPage}>
          <MessageSquareIcon data-icon="inline-start"/>
          Comment on page
        </Button>
        <Button size="sm" variant="outline">
          <SquareDashedIcon data-icon="inline-start"/>
          Select a region
        </Button>
      </>),
}
```

## Default render

```tsx
(args) => (<div className="max-w-sm border border-border p-panel">
      <PanelHeader {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### TitleOnly

```tsx
{
    args: { count: undefined, actions: undefined, toolbar: undefined, headingLevel: 3 }
}
```

### FocusableHeading

```tsx
{
    args: { headingProps: { tabIndex: -1, id: "panel-heading" } }
}
```
