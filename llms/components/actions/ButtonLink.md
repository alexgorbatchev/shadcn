# ButtonLink

Story: @alexgorbatchev/shadcn/components/actions/ButtonLink
Source: src/components/stories/actions/ButtonLink.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/ButtonLink.stories.tsx)

## Public imports

```tsx
import { AnalyticsProvider } from "@alexgorbatchev/shadcn/analytics";
import { Button, ButtonLink } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, MouseEvent, ReactElement } from "react";
import { ArrowRightIcon, BookOpenIcon, ExternalLinkIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  align?: "start" | "center" | "end" | null;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  fullWidth?: boolean | null;
  hitArea?: "control" | "large" | null;
  size?: "default" | "content" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null;
  truncate?: boolean | null;
  variant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
}
```

## Default component

```tsx
ButtonLink
```

## Story controls

```tsx
{
    variant: { control: "select", options: VARIANTS },
    size: { control: "select", options: ["default", "content", ...TEXT_SIZES, ...ICON_SIZES] },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Default args

```tsx
{
    href: "#docs",
    children: "Docs",
    onClick: fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault()),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Outline

```tsx
{
    args: { variant: "outline" }
}
```

### CurrentPage

```tsx
{
    render: (args) => (<nav aria-label="Views" className="flex gap-2">
      <ButtonLink {...args} variant="outline" href="#home" aria-current="page">
        Home
      </ButtonLink>
      <ButtonLink {...args} variant="outline" href="#board">
        Board
      </ButtonLink>
    </nav>)
}
```

### Variants

```tsx
{
    render: (args) => (<div className="grid grid-cols-2 gap-4">
      {VARIANTS.map((variant) => (<div key={variant} className="contents">
          <ButtonLink {...args} variant={variant}>{`${variant} link`}</ButtonLink>
          <Button variant={variant}>{`${variant} button`}</Button>
        </div>))}
    </div>)
}
```

### Sizes

```tsx
{
    render: (args) => (<div className="grid grid-cols-2 items-center gap-4">
      {TEXT_SIZES.map((size) => (<div key={size} className="contents">
          <ButtonLink {...args} size={size}>{`${size} link`}</ButtonLink>
          <Button size={size}>{`${size} button`}</Button>
        </div>))}
      {ICON_SIZES.map((size) => (<div key={size} className="contents">
          <ButtonLink {...args} size={size} aria-label={`${size} link`}>
            <ArrowRightIcon />
          </ButtonLink>
          <Button size={size} aria-label={`${size} button`}>
            <ArrowRightIcon />
          </Button>
        </div>))}
    </div>)
}
```

### CompactDensity

```tsx
{
    render: (args) => (<div className="flex flex-wrap items-center gap-4">
      <ButtonLink {...args} density="compact">
        Compact link
      </ButtonLink>
      <Button density="compact">Compact button</Button>
      <ButtonLink {...args} density="comfortable">
        Comfortable link
      </ButtonLink>
    </div>)
}
```

### WithIcons

```tsx
{
    render: (args) => (<div className="grid grid-cols-2 gap-4">
      <ButtonLink {...args} aria-label="Leading link">
        <BookOpenIcon data-icon="inline-start" data-testid="ButtonLink--leading-icon"/>
        <span>Docs</span>
      </ButtonLink>
      <Button aria-label="Leading button">
        <BookOpenIcon data-icon="inline-start"/>
        <span>Docs</span>
      </Button>
      <ButtonLink {...args} aria-label="Trailing link">
        <span>Next</span>
        <ArrowRightIcon data-icon="inline-end" data-testid="ButtonLink--trailing-icon"/>
      </ButtonLink>
      <Button aria-label="Trailing button">
        <span>Next</span>
        <ArrowRightIcon data-icon="inline-end"/>
      </Button>
    </div>)
}
```

### RouterLink

```tsx
{
    args: { variant: "outline", ref: fn() },
    render: ({ href: _href, ...args }) => (<div className="flex flex-wrap items-center gap-4">
      <ButtonLink {...args} render={<AppLink to="/staging" onClick={routerNavigate}/>}>
        <ExternalLinkIcon aria-hidden="true" data-icon="inline-start"/>
        Open Staging
      </ButtonLink>
      <Button variant="outline">
        <ExternalLinkIcon aria-hidden="true" data-icon="inline-start"/>
        Outline button
      </Button>
    </div>)
}
```

### RouterLinkAnalytics

```tsx
{
    args: { onClick: fn() },
    decorators: [
        (Story) => (<AnalyticsProvider enabled transport={{ track: trackLinkActivation }}>
        <Story />
      </AnalyticsProvider>),
    ],
    render: ({ href: _href, ...args }) => (<div className="flex items-center gap-4">
      <ButtonLink {...args} render={<ClientRouterLink to="/plans" onNavigate={clientNavigate}/>}>
        Plans
      </ButtonLink>
      <ButtonLink {...args} render={<ClientRouterLink to="/blocked" onNavigate={clientNavigate} onClick={(event) => event.preventDefault()}/>}>
        Blocked
      </ButtonLink>
    </div>)
}
```

### RenderCallback

```tsx
{
    args: { density: "compact" },
    render: (args) => (<ButtonLink {...args} render={(props, state) => <a {...props} title={`${state.slot} ${state.density}`}/>}>
      Docs
    </ButtonLink>)
}
```

### TruncatedLabel

```tsx
{
    args: { truncate: true, children: "A very long playlist title that must fit its container" },
    decorators: [
        (Story) => (<div className="w-36">
        <Story />
      </div>),
    ]
}
```

### FullWidthStartAligned

```tsx
{
    args: { fullWidth: true, align: "start", variant: "outline", children: "Open settings" },
    decorators: [
        (Story) => (<section aria-label="Link area" className="w-full max-w-96">
        <Story />
      </section>),
    ]
}
```
