# HoverCard

Story: @alexgorbatchev/shadcn/components/overlays/HoverCard
Source: src/components/stories/overlays/HoverCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/HoverCard.stories.tsx)

## Public imports

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger, DirectionProvider, DensityProvider, Avatar, AvatarFallback, AvatarImage, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { EyeIcon } from "lucide-react";
import type { ComponentProps, ReactElement } from "react";
import { useState } from "react";
```

## React example

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#profile" delay={0} closeDelay={0}>
        Alex's profile
      </HoverCardTrigger>
      <HoverCardContent>
        <p>Builds accessible component libraries.</p>
      </HoverCardContent>
    </HoverCard>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
}
```

## Default component

```tsx
HoverCard
```

## Default args

```tsx
{ onOpenChange: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: (args) => (<HoverCard {...args}>
      <HoverCardTrigger href="#profile" delay={0} closeDelay={0}>
        Alex's profile
      </HoverCardTrigger>
      <HoverCardContent>
        <p>Builds accessible component libraries.</p>
      </HoverCardContent>
    </HoverCard>)
}
```

### StateCallback

```tsx
{
    render: (args) => (<HoverCard {...args}>
      <HoverCardTrigger href="#profile" delay={0} closeDelay={0}>
        Alex's profile
      </HoverCardTrigger>
      <HoverCardContent density="compact" className={contentClassName}>
        <p>Builds accessible component libraries.</p>
      </HoverCardContent>
    </HoverCard>)
}
```

### RightToLeftEndAligned

```tsx
{
    render: (args) => <RTLProfilePreview {...args} align="end"/>
}
```

### RightToLeftInlineStart

```tsx
{
    render: (args) => <RTLProfilePreview {...args} side="inline-start"/>
}
```

### RightToLeftInlineEnd

```tsx
{
    render: (args) => <RTLProfilePreview {...args} side="inline-end"/>
}
```

### Bottom

```tsx
{
    render: (args) => <ProfilePreview {...args}/>
}
```

### Top

```tsx
{
    render: (args) => <ProfilePreview {...args} side="top"/>
}
```

### Left

```tsx
{
    render: (args) => <ProfilePreview {...args} side="left"/>
}
```

### Right

```tsx
{
    render: (args) => <ProfilePreview {...args} side="right"/>
}
```

### EndAligned

```tsx
{
    render: (args) => <ProfilePreview {...args} align="end"/>
}
```

### CompactPortal

```tsx
{
    render: (args) => (<DensityProvider density="compact">
      <ProfilePreview {...args}/>
    </DensityProvider>)
}
```

### TriggerDelays

```tsx
{
    render: (args) => (<HoverCard {...args}>
      <HoverCardTrigger href="#profile" delay={200} closeDelay={250}>
        Delayed profile
      </HoverCardTrigger>
      <HoverCardContent>Delayed preview</HoverCardContent>
    </HoverCard>)
}
```

### KeyboardNavigation

```tsx
{
    render: (args) => (<>
      <ProfilePreview {...args}/>
      <a href="#next">Next destination</a>
    </>)
}
```

### RightToLeft

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <div dir="rtl" className="flex justify-center py-32">
        <HoverCard {...args}>
          <HoverCardTrigger href="#profile" delay={0} closeDelay={0}>
            ملف أليكس
          </HoverCardTrigger>
          <HoverCardContent align="start" alignOffset={0}>
            <p>يبني مكتبات مكونات قابلة للوصول.</p>
          </HoverCardContent>
        </HoverCard>
      </div>
    </DirectionProvider>)
}
```

### Payload

```tsx
{
    render: () => (<HoverCard<string>>
      {({ payload }) => (<div className="flex justify-center gap-8 py-32">
          <HoverCardTrigger<string> href="#alex" delay={0} closeDelay={0} payload="Alex">
            Preview Alex
          </HoverCardTrigger>
          <HoverCardTrigger<string> href="#blair" delay={0} closeDelay={0} payload="Blair">
            Preview Blair
          </HoverCardTrigger>
          <HoverCardContent>Profile: {payload?.toUpperCase()}</HoverCardContent>
        </div>)}
    </HoverCard>)
}
```

### CancelledOpening

```tsx
{
    render: (args) => (<HoverCard {...args}>
      <HoverCardTrigger href="#profile" delay={0} closeDelay={0}>
        Alex's profile
      </HoverCardTrigger>
      <HoverCardContent>
        <p>Builds accessible component libraries.</p>
      </HoverCardContent>
    </HoverCard>),
    args: { onOpenChange: fn((_open, details) => details.cancel()) }
}
```

### CancelledClosing

```tsx
{
    render: (args) => <ProfilePreview {...args}/>,
    args: {
        onOpenChange: fn((open, details) => {
            if (!open)
                details.cancel();
        }),
    }
}
```

### PointerTransfer

```tsx
{
    render: (args) => <ProfilePreview {...args} closeDelay={200}/>
}
```

### NativeRenderAndRefs

```tsx
{
    render: (args) => (<HoverCard {...args}>
      <HoverCardTrigger href="#profile" delay={0} closeDelay={0} render={<a />} ref={triggerRef}>
        Rendered profile
      </HoverCardTrigger>
      <HoverCardContent render={<section aria-label="Profile details"/>} ref={popupRef}>
        Native preview
      </HoverCardContent>
    </HoverCard>)
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [isOpen, setIsOpen] = useState(false);
        return (<div className="flex flex-col items-start gap-control-gap">
        <div className="flex flex-wrap items-center gap-control-gap">
          <Button onClick={() => setIsOpen(!isOpen)}>
            <EyeIcon data-icon="inline-start"/>
            Toggle preview
          </Button>
          <HoverCard {...args} triggerId="controlled-profile" open={isOpen} onOpenChange={(open, details) => {
                args.onOpenChange?.(open, details);
                setIsOpen(open);
            }}>
            <HoverCardTrigger id="controlled-profile" href="#profile" delay={0} closeDelay={0} className="rounded-sm px-2 py-1 text-primary underline underline-offset-4">
              Controlled profile
            </HoverCardTrigger>
            <HoverCardContent>Controlled preview</HoverCardContent>
          </HoverCard>
        </div>
        <output className="text-muted-foreground" aria-label="Preview state">
          {isOpen ? "Preview open" : "Preview closed"}
        </output>
      </div>);
    }
}
```
