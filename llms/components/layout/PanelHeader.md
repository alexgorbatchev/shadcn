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

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The panel's name, rendered as its heading.
  title: ReactNode;
  // Icon buttons at the end of the heading row, such as close or expand. Keep them to icon-sized buttons.
  actions?: ReactNode;
  // A count shown after the title in muted text, such as the number of comments.
  count?: ReactNode;
  density?: Density;
  // Heading level for the title; panels beside a page's `h1` use `h2` (the default).
  headingLevel?: 2 | 3;
  // Props for the heading element, such as a ref and `tabIndex` to move focus to the panel.
  headingProps?: Omit<DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>, "children">;
  // The panel's primary and secondary actions, laid out as one row under the heading that wraps as a group.
  toolbar?: ReactNode;
}
```

## Default component

```tsx
PanelHeader
```

## Story controls

```tsx
{ headingProps: { table: { type: { summary: 'Omit<ComponentProps<"h2">, "children">' } } } }
```

## Default args

```tsx
{
    title: "Comments",
    count: 3,
    actions: (<Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon-sm" hitArea="large" aria-label="Close comments" aria-keyshortcuts="Escape" onClick={close}>
              <XIcon />
            </Button>}/>
        <TooltipContent align="end">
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
(args) => (<div className="mt-6 max-w-sm border border-border p-panel">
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
