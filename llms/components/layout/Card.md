# Card

Story: @alexgorbatchev/shadcn/components/layout/Card
Source: src/components/stories/layout/Card.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/Card.stories.tsx)

## Public imports

```tsx
import { Alert, AlertDescription, AlertTitle, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction, Button, Badge, Input, Field, FieldGroup, FieldLabel } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import {
  CheckCircle2Icon,
  CheckIcon,
  ExternalLinkIcon,
  EyeIcon,
  PlusIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { useId, useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  size?: "default" | "sm";
  variant?: "default" | "hero" | null;
}
```

## Default component

```tsx
Card
```

## Story controls

```tsx
{
    size: { control: "select", options: ["default", "sm"] },
    variant: { control: "select", options: ["default", "hero"] },
}
```

## Default args

```tsx
{ ref: fn(), onClick: fn() }
```

## Default render

```tsx
(args) => {
    const titleId = useId();
    const [isOpen, setIsOpen] = useState(false);
    return (<Card role="region" aria-labelledby={titleId} {...args}>
        <CardHeader ref={headerRef} aria-label="Project header">
          <CardTitle ref={titleRef} id={titleId}>
            <h2>Project settings</h2>
          </CardTitle>
          <CardDescription ref={descriptionRef}>Configure your workspace.</CardDescription>
          <CardAction ref={actionRef} aria-label="Project state">
            <Badge variant="success">Ready</Badge>
          </CardAction>
        </CardHeader>
        <CardContent ref={contentRef} aria-label="Project content">
          {isOpen ? "Project opened" : "Local tools, one consistent interface."}
        </CardContent>
        <CardFooter ref={footerRef} aria-label="Project actions">
          <Button onClick={() => setIsOpen(true)} disabled={isOpen}>
            <ExternalLinkIcon data-icon="inline-start"/>
            Open project
          </Button>
        </CardFooter>
      </Card>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Small

```tsx
{
    args: { size: "sm" }
}
```

### Hero

```tsx
{
    args: { variant: "hero", onPointerMove: fn(), onPointerLeave: fn() }
}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### CompactSmall

```tsx
{
    args: { density: "compact", size: "sm" }
}
```

### SizeComparison

```tsx
{
    render: () => (<div className="flex items-start gap-4">
      <Card aria-label="Default spacing" role="region" density="comfortable">
        <CardHeader>
          <CardTitle>Default spacing</CardTitle>
          <CardDescription>Comfortable default</CardDescription>
        </CardHeader>
        <CardContent>Project ready</CardContent>
        <CardFooter>Default footer</CardFooter>
      </Card>
      <Card aria-label="Small spacing" role="region" size="sm" density="comfortable">
        <CardHeader>
          <CardTitle>Small spacing</CardTitle>
          <CardDescription>Comfortable small</CardDescription>
        </CardHeader>
        <CardContent>Project ready</CardContent>
        <CardFooter>Small footer</CardFooter>
      </Card>
      <Card aria-label="Compact spacing" role="region" density="compact">
        <CardHeader>
          <CardTitle>Compact spacing</CardTitle>
          <CardDescription>Compact default</CardDescription>
        </CardHeader>
        <CardContent>Project ready</CardContent>
        <CardFooter>Compact footer</CardFooter>
      </Card>
    </div>)
}
```

### WithImage

```tsx
{
    render: (args) => (<Card role="region" aria-label="Profile" {...args}>
      <img src={fixture_avatarImage} alt="Alex portrait" className="h-36 w-full object-cover"/>
      <CardHeader>
        <CardTitle>Alex</CardTitle>
        <CardDescription>Project maintainer</CardDescription>
      </CardHeader>
      <CardContent>Maintaining accessible components.</CardContent>
      <CardFooter>Available for collaboration</CardFooter>
    </Card>)
}
```

### WithoutAction

```tsx
{
    render: (args) => (<Card {...args} role="region" aria-label="Read-only project">
      <CardHeader>
        <CardTitle>Read-only project</CardTitle>
        <CardDescription>No pending actions.</CardDescription>
      </CardHeader>
      <CardContent>Project ready</CardContent>
      <CardFooter>Last updated today</CardFooter>
    </Card>)
}
```

### WithoutFooter

```tsx
{
    render: (args) => (<Card {...args} role="region" aria-label="Project note">
      <CardHeader>
        <CardTitle>Project note</CardTitle>
        <CardDescription>No actions required.</CardDescription>
      </CardHeader>
      <CardContent>All changes saved.</CardContent>
    </Card>)
}
```

### StretchedFooter

```tsx
{
    render: (args) => (<div className="grid grid-cols-2 gap-4">
      <Card {...args} role="region" aria-label="Short card">
        <CardHeader>
          <CardTitle>Short</CardTitle>
        </CardHeader>
        <CardContent>One line.</CardContent>
        <CardFooter>Short footer</CardFooter>
      </Card>
      <Card {...args} role="region" aria-label="Tall card">
        <CardHeader>
          <CardTitle>Tall</CardTitle>
          <CardDescription>A description that adds height to this card.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>First line.</p>
          <p>Second line.</p>
          <p>Third line.</p>
        </CardContent>
        <CardFooter>Tall footer</CardFooter>
      </Card>
    </div>)
}
```

### CustomSpacing

```tsx
{
    render: (args) => {
        const [spacing, setSpacing] = useState(16);
        const style: CardSpacingStyle = { "--card-spacing": `${spacing}px` };
        return (<Card {...args} style={style} role="region" aria-label="Adjustable spacing">
        <CardHeader>
          <CardTitle>Adjustable spacing</CardTitle>
          <CardDescription>Change the inset of every section.</CardDescription>
        </CardHeader>
        <CardContent>Project ready</CardContent>
        <CardFooter>
          <Button onClick={() => setSpacing(32)}>
            <PlusIcon data-icon="inline-start"/>
            Increase spacing
          </Button>
        </CardFooter>
      </Card>);
    }
}
```

### RightToLeft

```tsx
{
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### WrappedAction

```tsx
{
    render: (args) => (<div className="flex flex-col items-start gap-4">
      {[
            { label: "Narrow card", className: "w-72" },
            { label: "Wide card", className: "w-[40rem] max-w-full" },
        ].map(({ label, className }) => (<Card {...args} key={label} role="region" aria-label={label} className={className}>
          <CardHeader wrap>
            <CardTitle size="lg">Should we keep the retro palette for the launch?</CardTitle>
            <CardDescription>Asked by your agent</CardDescription>
            <CardAction>
              <Button variant="outline" size="sm">
                <EyeIcon data-icon="inline-start"/>
                Show decision
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>Answered: No</CardContent>
        </Card>))}
    </div>)
}
```

### LoginForm

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [email, setEmail] = useState("");
        return (<Card {...args} role="region" aria-label="Account sign in" className="w-80">
        <CardHeader>
          <CardTitle>
            <h2>Sign in</h2>
          </CardTitle>
          <CardDescription>Enter your account details.</CardDescription>
          <CardAction>
            <Badge variant="secondary">Account</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form id={`${id}-login`} aria-label="Sign in details" onSubmit={(event) => {
                event.preventDefault();
                setEmail(String(new FormData(event.currentTarget).get("email")));
            }}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
                <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required/>
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
                <Input id={`${id}-password`} name="password" type="password" autoComplete="current-password" required/>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" form={`${id}-login`} className="w-full">
            <CheckIcon data-icon="inline-start"/>
            Submit account details
          </Button>
          <output aria-label="Submitted email">{email}</output>
        </CardFooter>
      </Card>);
    }
}
```

### RightToLeftLoginForm

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [email, setEmail] = useState("");
        return (<Card {...args} role="region" aria-label="Account sign in" className="w-80">
        <CardHeader>
          <CardTitle>
            <h2>Sign in</h2>
          </CardTitle>
          <CardDescription>Enter your account details.</CardDescription>
          <CardAction>
            <Badge variant="secondary">Account</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form id={`${id}-login`} aria-label="Sign in details" onSubmit={(event) => {
                event.preventDefault();
                setEmail(String(new FormData(event.currentTarget).get("email")));
            }}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
                <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required/>
              </Field>
              <Field>
                <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
                <Input id={`${id}-password`} name="password" type="password" autoComplete="current-password" required/>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" form={`${id}-login`} className="w-full">
            <CheckIcon data-icon="inline-start"/>
            Submit account details
          </Button>
          <output aria-label="Submitted email">{email}</output>
        </CardFooter>
      </Card>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### EdgeToEdge

```tsx
{
    render: function Render(args) {
        const [spacing, setSpacing] = useState(16);
        const [choice, setChoice] = useState("");
        const style: CardSpacingStyle = { "--card-spacing": `${spacing}px` };
        return (<Card {...args} style={style} role="region" aria-label="Workspace terms" className="w-80">
        <CardHeader>
          <CardTitle>Workspace terms</CardTitle>
          <CardDescription>Review the agreement.</CardDescription>
        </CardHeader>
        <CardContent className="-mb-(--card-spacing)">
          <section aria-label="Agreement text" tabIndex={0} className="-mx-(--card-spacing) flex max-h-32 flex-col gap-4 overflow-y-auto border-t bg-muted/50 px-(--card-spacing) py-4">
            {Array.from({ length: 8 }, (_, index) => (<p key={index}>Term {index + 1}: Keep project details available to your team.</p>))}
          </section>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setChoice("Declined")}>
              <XIcon data-icon="inline-start"/>
              Decline
            </Button>
            <Button onClick={() => setChoice("Accepted")}>
              <CheckIcon data-icon="inline-start"/>
              Accept
            </Button>
            <Button variant="ghost" onClick={() => setSpacing(32)}>
              <PlusIcon data-icon="inline-start"/>
              Increase inset
            </Button>
          </div>
          <output aria-label="Agreement choice">{choice}</output>
        </CardFooter>
      </Card>);
    }
}
```

### RightToLeftEdgeToEdge

```tsx
{
    render: function Render(args) {
        const [spacing, setSpacing] = useState(16);
        const [choice, setChoice] = useState("");
        const style: CardSpacingStyle = { "--card-spacing": `${spacing}px` };
        return (<Card {...args} style={style} role="region" aria-label="Workspace terms" className="w-80">
        <CardHeader>
          <CardTitle>Workspace terms</CardTitle>
          <CardDescription>Review the agreement.</CardDescription>
        </CardHeader>
        <CardContent className="-mb-(--card-spacing)">
          <section aria-label="Agreement text" tabIndex={0} className="-mx-(--card-spacing) flex max-h-32 flex-col gap-4 overflow-y-auto border-t bg-muted/50 px-(--card-spacing) py-4">
            {Array.from({ length: 8 }, (_, index) => (<p key={index}>Term {index + 1}: Keep project details available to your team.</p>))}
          </section>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setChoice("Declined")}>
              <XIcon data-icon="inline-start"/>
              Decline
            </Button>
            <Button onClick={() => setChoice("Accepted")}>
              <CheckIcon data-icon="inline-start"/>
              Accept
            </Button>
            <Button variant="ghost" onClick={() => setSpacing(32)}>
              <PlusIcon data-icon="inline-start"/>
              Increase inset
            </Button>
          </div>
          <output aria-label="Agreement choice">{choice}</output>
        </CardFooter>
      </Card>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### FlushAlertStrip

```tsx
{
    render: () => (<div className="flex max-w-md flex-col gap-4">
      <Card role="region" aria-label="Picked up decision">
        <CardHeader>
          <CardTitle>Which option should we use?</CardTitle>
          <CardDescription>Q1 · asked Nov 15</CardDescription>
        </CardHeader>
        <CardContent>Keep the current workflow</CardContent>
        <Alert variant="success" density="compact">
          <CheckCircle2Icon aria-hidden="true"/>
          <AlertTitle>Answered</AlertTitle>
          <AlertDescription>Sent 6:29 AM · picked up 6:29 AM</AlertDescription>
        </Alert>
      </Card>
      <Card role="region" aria-label="Pending pickup decision">
        <Alert variant="warning" density="compact">
          <TriangleAlertIcon aria-hidden="true"/>
          <AlertTitle>Pending pickup</AlertTitle>
          <AlertDescription>Sent 6:27 AM · not picked up yet</AlertDescription>
        </Alert>
        <CardHeader>
          <CardTitle>Which fallback should we use?</CardTitle>
          <CardDescription>Q2 · asked Nov 15</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="default" appearance="outline" density="compact">
            <AlertTitle>Nested alert</AlertTitle>
            <AlertDescription>Stays framed inside CardContent.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>)
}
```
