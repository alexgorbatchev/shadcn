# UserBubble

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/UserBubble
Source: src/components/stories/assistant-ui/elements/conversations/UserBubble.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/UserBubble.stories.tsx)

## Default component

```tsx
UserBubble
```

## Default args

```tsx
{ children: "Inspect the service" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### LongMessage

```tsx
{
    args: {
        children: "Compare the last three deployments, list what changed between them, and check /srv/releases/2026-10-12/configuration/production.toml for differences.",
    }
}
```
