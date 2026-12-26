# Button

Story: @alexgorbatchev/shadcn/components/actions/Button
Source: src/components/stories/actions/Button.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/Button.stories.tsx)

## Public imports

```tsx
import { Button, buttonVariants, Collapsible, CollapsibleContent, CollapsibleTrigger, Alert, AlertDescription, Kbd, Input, IconText } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import {
  ArrowRightIcon,
  BookmarkIcon,
  CheckIcon,
  CommandIcon,
  CornerDownLeftIcon,
  FocusIcon,
  ImportIcon,
  LockOpenIcon,
  LogInIcon,
  RefreshCwIcon,
  SaveIcon,
  ScanTextIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import { useState, type ReactElement, type FormEvent, type ComponentProps } from "react";
```

## React example

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { SaveIcon } from "lucide-react";

export function Example() {
  return (
    <Button>
      <SaveIcon aria-hidden data-icon="inline-start" />
      Save changes
    </Button>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  align?: "start" | "center" | "end" | null;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Disables activation while keeping the button focusable and explaining why on focus or hover.
  disabledReason?: string;
  fullWidth?: boolean | null;
  // How far around the button a press still counts. `control` (default) follows the density: the painted button, and
  // at least 44px at touch density. `large` takes at least 44px at every density, for a small button that stands alone
  // over other content, such as a carousel arrow. Leave it out where other controls sit within a few pixels.
  hitArea?: "control" | "large";
  // Shows a spinner in place of the leading icon and blocks activation while the action it started runs. The button
  // keeps its accessible name and keyboard focus, and reports `aria-busy`.
  loading?: boolean;
  size?: "default" | "content" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null;
  truncate?: boolean | null;
  variant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
}
```

## Default component

```tsx
Button
```

## Story controls

```tsx
{
    variant: {
        control: "select",
        options: [
            "default",
            "outline",
            "secondary",
            "ghost",
            "plain",
            "destructive",
            "success",
            "warning",
            "link",
            "pad",
        ],
    },
    size: {
        control: "select",
        options: ["default", "content", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Default args

```tsx
{ children: "Save changes", onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>)
}
```

### HoverPrimaryLight

```tsx
{
    render: Default.render,
    globals: { theme: "light", density: "comfortable" }
}
```

### Outline

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "outline" }
}
```

### Secondary

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "secondary" }
}
```

### Ghost

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "ghost" }
}
```

### Plain

```tsx
{
    args: {
        variant: "plain",
        size: "icon",
        hitArea: "large",
        "aria-label": "Bookmarks",
        children: <BookmarkIcon aria-hidden/>,
    },
    render: (args) => (<Collapsible defaultOpen>
      <div className="flex w-fit rounded-sm border border-input">
        <CollapsibleTrigger render={<Button {...args}/>}/>
      </div>
      <CollapsibleContent className="pt-2 text-sm">No bookmarks yet.</CollapsibleContent>
    </Collapsible>)
}
```

### Destructive

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "destructive" }
}
```

### Success

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "success" }
}
```

### Warning

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "warning" }
}
```

### Link

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "link" }
}
```

### Pad

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { variant: "pad", size: "content" }
}
```

### DisabledPad

```tsx
{
    render: Default.render,
    args: { variant: "pad", size: "content", disabled: true }
}
```

### Disabled

```tsx
{
    render: Default.render,
    args: { disabled: true }
}
```

### WithIcon

```tsx
{
    args: {
        children: (<>
        <ArrowRightIcon aria-hidden data-icon="inline-start"/>
        Next
      </>),
    }
}
```

### Loading

```tsx
{
    args: { loading: true, children: "Saving" }
}
```

### LoadingWithIcon

```tsx
{
    render: function Example({ onClick }): ReactElement {
        const [isLoading, setIsLoading] = useState(false);
        const startLoading = () => setIsLoading(true);
        return (<div className="flex flex-col items-start gap-2">
        <div className="flex gap-2">
          <Button loading={isLoading} onClick={(event) => {
                onClick?.(event);
                startLoading();
            }}>
            <RefreshCwIcon data-testid="Button--leading" data-icon="inline-start"/>
            Reload
            <ArrowRightIcon data-testid="Button--trailing" data-icon="inline-end"/>
          </Button>
          <Button variant="outline" onClick={() => setIsLoading(false)}>
            <CheckIcon aria-hidden="true" data-icon="inline-start"/>
            Finish
          </Button>
        </div>
        <Button loading={isLoading} size="icon-xs" variant="outline" aria-label="Reconnect" onClick={startLoading}>
          <RefreshCwIcon data-testid="Button--only"/>
        </Button>
        <Button loading={isLoading} size="sm" variant="outline" onClick={startLoading}>
          <RefreshCwIcon data-testid="Button--unmarked"/>
          Refresh
        </Button>
        <Button loading={isLoading} size="sm" variant="outline" aria-label="Sync" onClick={startLoading}>
          <RefreshCwIcon data-testid="Button--sole"/>
        </Button>
      </div>);
    }
}
```

### LoadingBlocksSubmit

```tsx
{
    render: function Example(): ReactElement {
        const [submissions, setSubmissions] = useState(0);
        return (<form className="flex flex-wrap items-center gap-2" onSubmit={(event) => {
                event.preventDefault();
                setSubmissions((count) => count + 1);
            }}>
        <Input aria-label="Name" className="min-w-32 flex-1"/>
        <Button type="submit" loading={submissions > 0}>
          <SaveIcon aria-hidden="true" data-icon="inline-start"/>
          Save
        </Button>
        <output>{submissions} submitted</output>
      </form>);
    }
}
```

### SizeXs

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { size: "xs" }
}
```

### SizeSm

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { size: "sm" }
}
```

### SizeLg

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { size: "lg" }
}
```

### Icon

```tsx
{
    args: { size: "icon", "aria-label": "Next page", children: <ArrowRightIcon /> }
}
```

### IconXs

```tsx
{
    args: { size: "icon-xs", "aria-label": "Next page", children: <ArrowRightIcon /> }
}
```

### IconSm

```tsx
{
    args: { size: "icon-sm", "aria-label": "Next page", children: <ArrowRightIcon /> }
}
```

### IconLg

```tsx
{
    args: { size: "icon-lg", "aria-label": "Next page", children: <ArrowRightIcon /> }
}
```

### StateCallback

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { className: fn(() => "font-normal") }
}
```

### FocusableDisabled

```tsx
{
    render: Default.render,
    args: { disabled: true, focusableWhenDisabled: true, className: fn(() => "font-normal") }
}
```

### DisabledWithReason

```tsx
{
    args: { children: "Import tracks", disabledReason },
    render: ({ children, ...args }) => (<Button {...args}>
      <ImportIcon aria-hidden="true" data-icon="inline-start"/>
      {children}
    </Button>)
}
```

### DisabledReasonRecovery

```tsx
{
    render: (args) => <DisabledReasonForm onClick={args.onClick}/>,
    beforeEach: () => {
        submitted.mockClear();
    }
}
```

### RightToLeftIcons

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Button {...args} dir="ltr" aria-label="Leading LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="rtl" aria-label="Leading RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
      <Button {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
    </div>)
}
```

### ExtraSmallRightToLeftIcons

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Button {...args} dir="ltr" aria-label="Leading LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="rtl" aria-label="Leading RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
      <Button {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
    </div>),
    args: { size: "xs" }
}
```

### SmallRightToLeftIcons

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Button {...args} dir="ltr" aria-label="Leading LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="rtl" aria-label="Leading RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
      <Button {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
    </div>),
    args: { size: "sm" }
}
```

### LargeRightToLeftIcons

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Button {...args} dir="ltr" aria-label="Leading LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="rtl" aria-label="Leading RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
      <Button {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
    </div>),
    args: { size: "lg" }
}
```

### CompactRightToLeftIcons

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <Button {...args} dir="ltr" aria-label="Leading LTR">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="rtl" aria-label="Leading RTL">
        <BookmarkIcon data-icon="inline-start"/>
        <span>Save</span>
      </Button>
      <Button {...args} dir="ltr" aria-label="Trailing LTR">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
      <Button {...args} dir="rtl" aria-label="Trailing RTL">
        <span>Save</span>
        <BookmarkIcon data-icon="inline-end"/>
      </Button>
    </div>),
    args: { density: "compact" }
}
```

### Rounded

```tsx
{
    render: (args) => (<Button {...args}>
      <SaveIcon aria-hidden data-icon="inline-start"/>
      {args.children}
    </Button>),
    args: { className: "rounded-full" }
}
```

### AsLink

```tsx
{
    render: () => (<a href="#login" className={buttonVariants({ variant: "outline" })} onClick={(event) => {
            event.preventDefault();
            onLogin();
        }}>
      <LogInIcon aria-hidden="true" data-icon="inline-start"/>
      Login
    </a>)
}
```

### StartAligned

```tsx
{
    args: { align: "start", className: "w-64", children: "Start aligned" }
}
```

### Inline

```tsx
{
    args: { variant: "link", size: "inline", align: "start", children: "Track title" }
}
```

### InlineInheritsLine

```tsx
{
    args: { variant: "link", size: "inline", align: "start", children: "Track title" },
    render: (args) => (<p style={{ lineHeight: "16px" }}>
      <Button {...args}/>
    </p>)
}
```

### EndAligned

```tsx
{
    args: { align: "end", className: "w-64", children: "End aligned" }
}
```

### TruncatedLabel

```tsx
{
    args: { truncate: true, children: "A very long track title that must fit its container" },
    decorators: [
        (Story) => (<div className="w-36">
        <Story />
      </div>),
    ]
}
```

### ContentHeight

```tsx
{
    args: { size: "content", variant: "outline", align: "start", fullWidth: true },
    decorators: [
        (Story) => (<section aria-label="Choice area" className="w-full max-w-96">
        <Story />
      </section>),
    ],
    render: (args) => (<Button {...args}>
      <IconText startEnhancer={<ScanTextIcon aria-hidden="true" data-icon="inline-start"/>}>
        <span>Use selected context</span>
        <span className="mt-1 block text-xs font-normal text-muted-foreground">
          Include the current page and annotations
        </span>
      </IconText>
    </Button>)
}
```

### OutlineInsideDestructiveAlert

```tsx
{
    args: { variant: "outline", size: "sm", children: "Load update" },
    render: (args) => (<div className="flex flex-col gap-3">
      <Button type="button" variant="outline" size="sm">
        <RefreshCwIcon aria-hidden="true" data-icon="inline-start"/>
        Baseline outline
      </Button>
      <Alert variant="destructive">
        <AlertDescription>
          <div className="flex flex-col items-start gap-2">
            <p>Could not deliver the update.</p>
            <Button {...args}>
              <RefreshCwIcon aria-hidden="true" data-icon="inline-start"/>
              {args.children}
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </div>)
}
```

### ExtraSmallPairWithKbd

```tsx
{
    render: () => (<div className="flex flex-wrap items-center gap-2">
      <Button type="button" variant="outline" size="xs">
        <XIcon aria-hidden="true" data-icon="inline-start"/>
        Cancel
      </Button>
      <Button type="button" variant="default" size="xs">
        <SendIcon aria-hidden="true" data-icon="inline-start"/>
        Post comment
        <Kbd className="gap-0.5">
          <span className="sr-only">Command Enter</span>
          <CommandIcon aria-hidden="true" className="size-3.5 max-h-full" strokeWidth={2.5}/>
          <CornerDownLeftIcon aria-hidden="true" className="size-3.5 max-h-full" strokeWidth={2.5}/>
        </Kbd>
      </Button>
    </div>)
}
```

### FocusIndicatorDark

```tsx
{
    globals: { theme: "dark", density: "comfortable" },
    render: () => (<div className="flex flex-wrap items-center gap-4 p-panel">
      {filledVariants.map((variant) => (<Button key={variant} variant={variant}>
          <FocusIcon aria-hidden="true" data-icon="inline-start"/>
          {`Focus ${variant}`}
        </Button>))}
    </div>)
}
```

### FocusIndicatorLight

```tsx
{
    globals: { theme: "light", density: "comfortable" },
    render: () => (<div className="flex flex-wrap items-center gap-4 p-panel">
      {filledVariants.map((variant) => (<Button key={variant} variant={variant}>
          <FocusIcon aria-hidden="true" data-icon="inline-start"/>
          {`Focus ${variant}`}
        </Button>))}
    </div>)
}
```

### FocusIndicatorNeutralDark

```tsx
{
    globals: { theme: "dark", density: "comfortable", preset: "shadcn" },
    render: () => (<div className="flex flex-wrap items-center gap-4 p-panel">
      {filledVariants.map((variant) => (<Button key={variant} variant={variant}>
          <FocusIcon aria-hidden="true" data-icon="inline-start"/>
          {`Focus ${variant}`}
        </Button>))}
    </div>)
}
```

### FocusIndicatorNeutralLight

```tsx
{
    globals: { theme: "light", density: "comfortable", preset: "shadcn" },
    render: () => (<div className="flex flex-wrap items-center gap-4 p-panel">
      {filledVariants.map((variant) => (<Button key={variant} variant={variant}>
          <FocusIcon aria-hidden="true" data-icon="inline-start"/>
          {`Focus ${variant}`}
        </Button>))}
    </div>)
}
```
