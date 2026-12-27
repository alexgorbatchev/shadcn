# Alert

Story: @alexgorbatchev/shadcn/components/feedback/Alert
Source: src/components/stories/feedback/Alert.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/Alert.stories.tsx)

## Public imports

```tsx
import { Alert, AlertAction, AlertActions, AlertDescription, AlertTitle, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ReactElement } from "react";
import {
  CheckIcon,
  CircleAlertIcon,
  DownloadIcon,
  EyeIcon,
  RotateCcwIcon,
  SearchIcon,
  Trash2Icon,
  TriangleAlertIcon,
  Undo2Icon,
  XIcon,
} from "lucide-react";
```

## React example

```tsx
import { Alert, AlertTitle, AlertDescription } from "@alexgorbatchev/shadcn";
import { CircleAlertIcon } from "lucide-react";

export function Example() {
  return (
    <Alert>
      <CircleAlertIcon />
      <AlertTitle>Changes saved</AlertTitle>
      <AlertDescription>Your project is up to date.</AlertDescription>
    </Alert>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  appearance?: "outline" | "tint" | "solid" | null;
  density?: Density;
  variant?: "default" | "destructive" | "success" | "warning" | "info" | null;
}
```

## Default component

```tsx
Alert
```

## Story controls

```tsx
{
    variant: { control: "select", options: ["default", "destructive", "success", "warning", "info"] },
    appearance: { control: "select", options: ["tint", "outline", "solid"] },
}
```

## Default render

```tsx
(args) => (<Alert {...args}>
      <CircleAlertIcon />
      <AlertTitle>Changes saved</AlertTitle>
      <AlertDescription>Your project is up to date.</AlertDescription>
    </Alert>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Destructive

```tsx
{
    args: { variant: "destructive" },
    render: (args) => (<Alert {...args}>
      <CircleAlertIcon />
      <AlertTitle>Changes not saved</AlertTitle>
      <AlertDescription>The connection dropped. Try again.</AlertDescription>
    </Alert>)
}
```

### Success

```tsx
{
    args: { variant: "success" }
}
```

### Info

```tsx
{
    args: { variant: "info" }
}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### WithAction

```tsx
{
    render: (args) => (<Alert {...args}>
      <AlertTitle>Message archived</AlertTitle>
      <AlertAction>
        <Button size="xs" onClick={onUndo}>
          <Undo2Icon data-icon="inline-start"/>
          Undo
        </Button>
      </AlertAction>
    </Alert>)
}
```

### Warning

```tsx
{
    render: (args) => (<Alert {...args} variant="warning">
      <TriangleAlertIcon aria-hidden="true"/>
      <AlertTitle>Subscription expires soon</AlertTitle>
      <AlertDescription>Renew your subscription to keep access.</AlertDescription>
    </Alert>)
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl", lang: "ar" },
    render: (args) => (<Alert {...args}>
      <CircleAlertIcon aria-hidden="true"/>
      <AlertTitle>تم حفظ التغييرات</AlertTitle>
      <AlertDescription>مشروعك محدّث.</AlertDescription>
    </Alert>)
}
```

### RightToLeftAction

```tsx
{
    render: (args) => (<Alert {...args}>
      <AlertTitle>Message archived</AlertTitle>
      <AlertAction>
        <Button size="xs" onClick={onUndo}>
          <Undo2Icon data-icon="inline-start"/>
          Undo
        </Button>
      </AlertAction>
    </Alert>),
    args: { dir: "rtl" }
}
```

### Outline

```tsx
{
    args: { appearance: "outline", variant: "success" }
}
```

### Solid

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      <Alert variant="destructive" appearance="solid">
        <CircleAlertIcon />
        <AlertTitle>The database is down</AlertTitle>
        <AlertDescription>
          No writes since 09:14. <a href="#incident">Open the incident</a>
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Disk space is low</AlertTitle>
        <AlertDescription>12% is left on the backup volume.</AlertDescription>
      </Alert>
    </div>)
}
```

### SolidVariants

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      {variants.map((variant) => (<Alert key={variant} variant={variant} appearance="solid">
          <CircleAlertIcon />
          <AlertTitle>Changes saved</AlertTitle>
          <AlertDescription>Your project is up to date.</AlertDescription>
        </Alert>))}
    </div>)
}
```

### TintAndOutlineScale

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      {appearances.map((appearance) => variants.map((variant) => (<Alert key={`${appearance}-${variant}`} variant={variant} appearance={appearance} data-variant={variant}>
            <CircleAlertIcon />
            <AlertTitle>Changes saved</AlertTitle>
            <AlertDescription>Your project is up to date.</AlertDescription>
          </Alert>)))}
    </div>)
}
```

### IconCentredOnText

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      {allDensities.map((density) => variants.map((variant) => (<div key={`${density}-${variant}`} className="flex flex-col gap-2">
            <Alert variant={variant} density={density} data-case="title">
              <CircleAlertIcon />
              <AlertTitle>Changes saved</AlertTitle>
            </Alert>
            <Alert variant={variant} density={density} data-case="description">
              <CircleAlertIcon />
              <AlertTitle>Changes saved</AlertTitle>
              <AlertDescription>Your project is up to date.</AlertDescription>
            </Alert>
            <Alert variant={variant} density={density} data-case="wrapping">
              <CircleAlertIcon />
              <AlertTitle>Changes saved</AlertTitle>
              <AlertDescription>{wrappingDescription}</AlertDescription>
            </Alert>
          </div>)))}
    </div>)
}
```

### ActionOnTitleBaseline

```tsx
{
    render: () => (<div className="flex w-96 max-w-full flex-col gap-2">
      {densities.map((density) => [true, false].map((hasAction) => (<div key={`${density}-${String(hasAction)}`} className="flex flex-col gap-2">
            <Alert density={density} data-case="title" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              {hasAction && (<AlertAction>
                  <Button size="xs">
                    <Undo2Icon data-icon="inline-start"/>
                    Undo
                  </Button>
                </AlertAction>)}
            </Alert>
            <Alert density={density} data-case="description" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              <AlertDescription>It moved to the archive.</AlertDescription>
              {hasAction && (<AlertAction>
                  <Button size="xs">
                    <Undo2Icon data-icon="inline-start"/>
                    Undo
                  </Button>
                </AlertAction>)}
            </Alert>
            <Alert density={density} data-case="wrapping" data-action={hasAction}>
              <AlertTitle>Message archived</AlertTitle>
              <AlertDescription>{wrappingDescription}</AlertDescription>
              {hasAction && (<AlertAction>
                  <Button size="xs">
                    <Undo2Icon data-icon="inline-start"/>
                    Undo
                  </Button>
                </AlertAction>)}
            </Alert>
          </div>)))}
    </div>)
}
```

### ActionClearOfText

```tsx
{
    render: () => (<div className="flex w-[342px] flex-col gap-2">
      {allDensities.flatMap((density) => [true, false].flatMap((hasIcon) => [true, false].map((hasTitle) => (<Alert key={`${density}-${hasIcon}-${hasTitle}`} density={density} data-case={`${density}, icon ${hasIcon}, title ${hasTitle}`}>
              {hasIcon && <CircleAlertIcon aria-hidden="true"/>}
              {hasTitle && <AlertTitle>Install the app</AlertTitle>}
              <AlertDescription>Add this page to your home screen for one-tap access.</AlertDescription>
              <AlertAction>
                <Button size="sm">
                  <DownloadIcon />
                  Install
                </Button>
              </AlertAction>
            </Alert>))))}
    </div>)
}
```

### WithActions

```tsx
{
    args: { variant: "destructive" },
    render: (args) => (<Alert {...args}>
      <CircleAlertIcon aria-hidden="true"/>
      <AlertTitle>Changes not saved</AlertTitle>
      <AlertDescription>The server did not answer. Check the connection, then save again.</AlertDescription>
      <AlertActions>
        <Button size="sm" variant="outline" onClick={onRetry}>
          <CheckIcon data-icon="inline-start"/>
          Save again
        </Button>
        <Button size="sm" variant="ghost">
          <Trash2Icon data-icon="inline-start"/>
          Discard changes
        </Button>
      </AlertActions>
    </Alert>)
}
```

### ActionsBelowText

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      {directions.flatMap((dir) => densities.flatMap((density) => lineCounts.flatMap((lines) => [true, false].flatMap((hasTitle) => [true, false].map((hasAction) => {
            const name = `${dir}, ${density}, ${lines} lines, title ${hasTitle}, action ${hasAction}`;
            return (<Alert key={name} dir={dir} density={density} variant="destructive" data-case={name}>
                    <CircleAlertIcon aria-hidden="true"/>
                    {hasTitle && <AlertTitle>Update failed</AlertTitle>}
                    <AlertDescription data-lines={lines}>{renderLines(lines)}</AlertDescription>
                    {hasAction && (<AlertAction>
                        <Button size="xs">
                          <XIcon data-icon="inline-start"/>
                          Dismiss
                        </Button>
                      </AlertAction>)}
                    <AlertActions>
                      <Button>
                        <RotateCcwIcon data-icon="inline-start"/>
                        Retry
                      </Button>
                    </AlertActions>
                  </Alert>);
        })))))}
    </div>)
}
```

### ActionsInEveryVariant

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      {appearances.flatMap((appearance) => variants.flatMap((variant) => [true, false].flatMap((hasTitle) => [true, false].map((hasActions) => (<Alert key={`${appearance}-${variant}-${hasTitle}-${hasActions}`} appearance={appearance} variant={variant} data-case={`${appearance}, ${variant}, title ${hasTitle}`} data-actions={hasActions}>
                <CircleAlertIcon aria-hidden="true"/>
                {hasTitle && <AlertTitle>Changes saved</AlertTitle>}
                <AlertDescription>{wrappingDescription}</AlertDescription>
                {hasActions && (<AlertActions>
                    <Button variant="outline">
                      <EyeIcon data-icon="inline-start"/>
                      Show changes
                    </Button>
                  </AlertActions>)}
              </Alert>)))))}
    </div>)
}
```

### ActionsInNarrowAlert

```tsx
{
    render: () => (<div className="flex w-60 flex-col gap-2">
      {directions.flatMap((dir) => [true, false].map((hasTitle) => (<Alert key={`${dir}-${hasTitle}`} dir={dir} variant="destructive" data-case={`${dir}, title ${String(hasTitle)}`}>
            <CircleAlertIcon aria-hidden="true"/>
            {hasTitle && <AlertTitle>Update failed</AlertTitle>}
            <AlertDescription>{wrappingDescription}</AlertDescription>
            <AlertActions>
              <Button>
                <RotateCcwIcon data-icon="inline-start"/>
                Check again
              </Button>
              <Button variant="outline">
                <EyeIcon data-icon="inline-start"/>
                Show all changes
              </Button>
            </AlertActions>
          </Alert>)))}
    </div>)
}
```

### ActionsInNestedAlerts

```tsx
{
    render: () => (<div className="flex w-96 max-w-full flex-col gap-2">
      <Alert variant="destructive" data-case="outer actions">
        <CircleAlertIcon aria-hidden="true"/>
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="warning" appearance="outline" data-case="inner text">
            <TriangleAlertIcon aria-hidden="true"/>
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertAction>
              <Button size="xs">
                <EyeIcon data-icon="inline-start"/>
                Show
              </Button>
            </AlertAction>
          </Alert>
        </AlertDescription>
        <AlertActions>
          <Button>
            <RotateCcwIcon data-icon="inline-start"/>
            Import again
          </Button>
        </AlertActions>
      </Alert>
      <Alert variant="warning" data-case="outer text">
        <TriangleAlertIcon aria-hidden="true"/>
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="destructive" appearance="outline" data-case="inner actions">
            <CircleAlertIcon aria-hidden="true"/>
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertActions>
              <Button>
                <SearchIcon data-icon="inline-start"/>
                Find files
              </Button>
            </AlertActions>
          </Alert>
        </AlertDescription>
      </Alert>
      <Alert variant="destructive" data-case="both actions">
        <CircleAlertIcon aria-hidden="true"/>
        <AlertTitle>The import stopped</AlertTitle>
        <AlertDescription>
          <Alert variant="warning" appearance="outline" data-case="inner actions without an icon">
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertActions>
              <Button>
                <SearchIcon data-icon="inline-start"/>
                Find files
              </Button>
            </AlertActions>
          </Alert>
        </AlertDescription>
        <AlertActions>
          <Button>
            <RotateCcwIcon data-icon="inline-start"/>
            Import again
          </Button>
        </AlertActions>
      </Alert>
    </div>)
}
```

### NestedAlertKeepsLayout

```tsx
{
    render: () => (<div className="flex w-96 max-w-full flex-col gap-2">
      <Alert data-case="reference">
        <CircleAlertIcon aria-hidden="true" className="size-8"/>
        <AlertDescription>The import stopped.</AlertDescription>
      </Alert>
      <Alert data-case="outer">
        <CircleAlertIcon aria-hidden="true" className="size-8"/>
        <AlertDescription>
          <p>The import stopped.</p>
          <Alert variant="warning" appearance="outline" data-case="inner">
            <AlertTitle>Two files are missing</AlertTitle>
            <AlertDescription>They moved after the import started.</AlertDescription>
            <AlertAction>
              <Button size="xs">
                <EyeIcon data-icon="inline-start"/>
                Show
              </Button>
            </AlertAction>
          </Alert>
        </AlertDescription>
      </Alert>
    </div>)
}
```

### ParagraphsShareTextWidthOnPhone

```tsx
{
    globals: { viewport: { value: "phone", isRotated: false } },
    render: () => (<Alert variant="warning">
      <TriangleAlertIcon aria-hidden="true"/>
      <AlertTitle>Recognition is not set up</AlertTitle>
      <AlertDescription>
        <p>{wrappingDescription}</p>
        <p>Set the provider and its credentials on the server, then restart it.</p>
      </AlertDescription>
    </Alert>)
}
```
