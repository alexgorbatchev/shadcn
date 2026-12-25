# Outline

Story: @alexgorbatchev/shadcn/components/navigation/Outline
Source: src/components/stories/navigation/Outline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/navigation/Outline.stories.tsx)

## Public imports

```tsx
import { Outline, OutlineItem, OutlineSection } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
Outline
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        className: "max-w-72",
        children: (<>
        <OutlineSection title="Basics" meta="2 of 3 answered">
          <OutlineItem label="Company name" state="Answered" onSelect={fn()}/>
          <OutlineItem label="Describe the company in one sentence" state="Not answered" onSelect={fn()}/>
          <OutlineItem label="Primary audience" state="Answered" onSelect={fn()}/>
        </OutlineSection>
        <OutlineSection title="Voice">
          <OutlineItem label="Technical jargon" onSelect={goToJargon}/>
        </OutlineSection>
      </>),
    }
}
```

### LongSectionTitle

```tsx
{
    args: {
        className: "w-56",
        children: (<OutlineSection title="Q7 · Supply-chain vendor quotes and proofs of concept">
        <OutlineItem label="What dependency data may go to vendors?" state="Not answered" onSelect={fn()}/>
      </OutlineSection>),
    }
}
```
