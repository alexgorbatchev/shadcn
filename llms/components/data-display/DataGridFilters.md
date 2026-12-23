# DataGridFilters

Story: @alexgorbatchev/shadcn/components/data-display/DataGridFilters
Source: src/components/stories/data-display/DataGridFilters.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DataGridFilters.stories.tsx)

## Default render

```tsx
() => <FilteredDataGridExample recordings={fixture_gridRecordings}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### CombinedWithSearch

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "tags", value: ["Vocal"] }]}/>)
}
```

### SavedValueWithoutOption

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "genre", value: ["Polka"] }]}/>)
}
```

### RuntimeOptions

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} options={{
            genre: [
                { label: "Deep house", value: "House" },
                { label: "Peak-time techno", value: "Techno" },
            ],
        }}/>)
}
```

### PresetsAndDisabledFilters

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} disabledReasons={{ genre: "Genres load after the library is read." }}/>)
}
```
