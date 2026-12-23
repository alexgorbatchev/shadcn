# DataGridColumnOptions

Story: @alexgorbatchev/shadcn/components/data-display/DataGridColumnOptions
Source: src/components/stories/data-display/DataGridColumnOptions.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DataGridColumnOptions.stories.tsx)

## Default render

```tsx
() => <VirtualDataGridExample files={fixture_gridFiles}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### FittedColumns

```tsx
{
    render: () => (<VirtualDataGridExample files={fixture_gridFiles} width={420} fitColumns preferredFillSize={240} showFittedColumnsInPicker/>)
}
```

### SheetPresentation

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} columnOptionsPresentation="sheet"/>
}
```
