# RecommendationCard

RecommendationCard presents one suggestion. Each action renders only when its handler is supplied: `onReject` (`rejectLabel`, default "Not this"), `onAlternatives` (`alternativesLabel`, default "Alternatives"), and `onAccept` (`acceptLabel`, default "Accept"). The `accepted` and `rejected` states replace the actions with `acceptedLabel` or `rejectedLabel` and keep keyboard focus on the card. Omit `confidenceLabel` to hide the confidence indicator; `fullWidth` spans the container.

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/RecommendationCard
Source: src/components/stories/assistant-ui/elements/data-visualization/RecommendationCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/RecommendationCard.stories.tsx)

## Public imports

```tsx
import { RecommendationCard } from "@alexgorbatchev/shadcn/assistant-ui/recommendation-card";
import { DensityProvider } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  acceptedLabel: string;
  children: ReactNode;
  question: string;
  state: RecommendationState;
  acceptLabel?: string;
  alternativesLabel?: string;
  // Confidence text beside the indicator; omit it to hide the indicator.
  confidenceLabel?: string;
  // Span the container's width instead of the compact card width.
  fullWidth?: boolean;
  // Each action renders only when its handler is supplied.
  onAccept?: (() => void);
  onAlternatives?: (() => void);
  onReject?: (() => void);
  // Receipt shown in the `rejected` state.
  rejectedLabel?: string;
  rejectLabel?: string;
}
```

## Default component

```tsx
RecommendationCard
```

## Default render

```tsx
(args) => <RecommendationCard {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        state: "idle",
        question: "Use the existing workspace?",
        children: "The configured workspace contains the required packages.",
        confidenceLabel: "High confidence",
        acceptedLabel: "Workspace selected",
        onAccept: fn(),
        onAlternatives: fn(),
    }
}
```

### CustomActions

```tsx
{
    args: {
        ...Default.args,
        question: "Harbor noodle bar",
        children: "Open now, 8 minutes away on foot.",
        confidenceLabel: undefined,
        acceptLabel: "Go",
        alternativesLabel: "More like this",
        rejectLabel: "Not this",
        onReject: fn(),
        fullWidth: true,
    },
    decorators: [
        (Story) => (<div className="w-[560px]">
        <Story />
      </div>),
    ]
}
```

### NarrowActions

```tsx
{
    args: CustomActions.args,
    decorators: [
        (Story) => (
        // The width at which the two buttons no longer share a line depends on the text size.
        <DensityProvider density="comfortable">
        <div className="w-76 max-w-full">
          <Story />
        </div>
      </DensityProvider>),
    ]
}
```

### WithoutActions

```tsx
{
    args: { ...Default.args, onAccept: undefined, onAlternatives: undefined }
}
```

### Accepted

```tsx
{
    args: { ...Default.args, state: "accepted" }
}
```

### Rejected

```tsx
{
    args: { ...CustomActions.args, state: "rejected", rejectedLabel: "Won't suggest this again" }
}
```

### LightTheme

```tsx
{
    args: {
        state: "idle",
        question: "Use the existing workspace?",
        children: "The configured workspace contains the required packages.",
        confidenceLabel: "High confidence",
        acceptedLabel: "Workspace selected",
        onAccept: fn(),
        onAlternatives: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        state: "idle",
        question: "Use the existing workspace?",
        children: "The configured workspace contains the required packages.",
        confidenceLabel: "High confidence",
        acceptedLabel: "Workspace selected",
        onAccept: fn(),
        onAlternatives: fn(),
    },
    globals: { theme: "dark" }
}
```
