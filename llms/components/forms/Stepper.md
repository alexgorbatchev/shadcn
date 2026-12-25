# Stepper

Story: @alexgorbatchev/shadcn/components/forms/Stepper
Source: src/components/stories/forms/Stepper.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/forms/Stepper.stories.tsx)

## Public imports

```tsx
import { Stepper, StepperList, StepperTrigger, StepperIndicator, StepperContent } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import {
  Stepper,
  StepperList,
  StepperTrigger,
  StepperIndicator,
  StepperContent,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Stepper defaultValue="profile">
      <StepperList aria-label="Onboarding steps">
        <StepperTrigger value="profile">
          <StepperIndicator completed>1</StepperIndicator>Profile
        </StepperTrigger>
        <StepperTrigger value="workspace">
          <StepperIndicator>2</StepperIndicator>Workspace
        </StepperTrigger>
        <StepperTrigger value="review" disabled>
          <StepperIndicator>3</StepperIndicator>Review
        </StepperTrigger>
      </StepperList>
      <StepperContent value="profile">Set up your profile.</StepperContent>
      <StepperContent value="workspace">Configure your workspace.</StepperContent>
    </Stepper>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Stepper
```

## Default args

```tsx
{ defaultValue: "profile", onValueChange: fn() }
```

## Default render

```tsx
(args) => (<Stepper {...args}>
      <StepperList aria-label="Onboarding steps">
        <StepperTrigger value="profile">
          <StepperIndicator completed>1</StepperIndicator>Profile
        </StepperTrigger>
        <StepperTrigger value="workspace">
          <StepperIndicator>2</StepperIndicator>Workspace
        </StepperTrigger>
        <StepperTrigger value="review" disabled>
          <StepperIndicator>3</StepperIndicator>Review
        </StepperTrigger>
      </StepperList>
      <StepperContent value="profile">Set up your profile.</StepperContent>
      <StepperContent value="workspace">Configure your workspace.</StepperContent>
    </Stepper>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### NarrowTouch

```tsx
{
    globals: { density: "touch" },
    decorators: [
        (Story) => (<div className="w-72">
        <Story />
      </div>),
    ]
}
```

### Vertical

```tsx
{
    args: { orientation: "vertical" }
}
```

### NativeStateCallbacks

```tsx
{
    render: (args) => (<Stepper {...args} className={() => "gap-3"}>
      <StepperList className={() => "gap-2"} aria-label="Steps">
        <StepperTrigger className={() => "font-medium"} value="profile">
          <StepperIndicator className="font-medium">1</StepperIndicator>Profile
        </StepperTrigger>
        <StepperTrigger className={() => "font-medium"} value="workspace">
          Workspace
        </StepperTrigger>
      </StepperList>
      <StepperContent className={() => "p-2"} value="profile">
        Profile details
      </StepperContent>
      <StepperContent className={() => "p-2"} value="workspace">
        Workspace details
      </StepperContent>
    </Stepper>)
}
```
