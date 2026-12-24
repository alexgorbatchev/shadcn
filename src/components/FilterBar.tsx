import type { ILabelValue } from "../options/types.js";
import type { ReactElement } from "react";
import { SearchIcon, XIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./InputGroup.js";
import { OptionSelect } from "./OptionSelect.js";
import { Button } from "./Button.js";
type FilterDefinition = {
  id: string;
  label: string;
  /** Text of the choice that clears this filter, such as "All statuses" or "Any time". Defaults to "All {label}". */
  allLabel?: string;
  options: readonly ILabelValue[];
};
type FilterBarProps = IDensityProps & {
  label: string;
  search: string;
  /** Hint shown in the empty search field. Defaults to the label, such as "Search plans…" for "Plans". */
  searchPlaceholder?: string;
  onSearchChange: (value: string) => void;
  filters: readonly FilterDefinition[];
  value: Record<string, string>;
  onValueChange: (value: Record<string, string>) => void;
  disabled?: boolean;
};
function FilterBar({
  label,
  search,
  searchPlaceholder = `Search ${label.toLowerCase()}…`,
  onSearchChange,
  filters,
  value,
  onValueChange,
  disabled,
  density,
}: FilterBarProps): ReactElement {
  return (
    <fieldset
      aria-label={label}
      disabled={disabled}
      data-density={density}
      className="flex min-w-0 flex-wrap items-center gap-2"
    >
      <InputGroup className="w-auto min-w-48 flex-1">
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          aria-label={`Search ${label}`}
          type="search"
          placeholder={searchPlaceholder}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </InputGroup>
      {filters.map((filter) => (
        <OptionSelect
          key={filter.id}
          aria-label={filter.label}
          value={value[filter.id] ?? ""}
          onValueChange={(next) => onValueChange({ ...value, [filter.id]: next })}
          options={[{ value: "", label: filter.allLabel ?? `All ${filter.label.toLowerCase()}` }, ...filter.options]}
        />
      ))}
      <Button
        type="button"
        variant="ghost"
        disabled={!search && !Object.values(value).some(Boolean)}
        onClick={() => {
          onSearchChange("");
          onValueChange({});
        }}
      >
        <XIcon aria-hidden="true" data-icon="inline-start" />
        Clear filters
      </Button>
    </fieldset>
  );
}
export { FilterBar };
export type { FilterBarProps, FilterDefinition };
