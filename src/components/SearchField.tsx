import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { SearchIcon, XIcon } from "lucide-react";
import { useRef, type ComponentProps, type ReactElement } from "react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./InputGroup.js";

type SearchFieldProps = Omit<
  ComponentProps<typeof InputGroupInput>,
  "aria-label" | "className" | "defaultValue" | "onChange" | "onValueChange" | "type" | "value"
> & {
  /** Names the field, such as "Search threads". */
  label: string;
  value: string;
  /** Called with the new text, and with an empty string when it is cleared. */
  onValueChange: (value: string) => void;
  /** Names the button that empties the field; defaults to "Clear search". */
  clearLabel?: string;
  /** Classes of the whole field, such as its width. */
  className?: string;
};

/**
 * A search or filter field: a search icon, the text, and a button that empties it while it holds any. Clearing returns
 * focus to the field. Its input is a native `searchbox`; other input props and `ref` go to it.
 */
function SearchField({
  label,
  value,
  onValueChange,
  clearLabel = "Clear search",
  className,
  density,
  disabled,
  readOnly,
  ref,
  ...props
}: SearchFieldProps): ReactElement {
  const input = useRef<HTMLInputElement>(null);
  const mergedRef = useMergedRefs(input, ref);
  return (
    <InputGroup density={density} data-slot="search-field" className={className}>
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput
        {...props}
        ref={mergedRef}
        type="search"
        aria-label={label}
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        // The browser's own clear mark would sit beside this field's button.
        className="[&::-webkit-search-cancel-button]:hidden"
        onChange={(event) => onValueChange(event.target.value)}
      />
      {value !== "" && !disabled && !readOnly && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label={clearLabel}
            onClick={() => {
              onValueChange("");
              input.current?.focus();
            }}
          >
            <XIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}

export { SearchField };
export type { SearchFieldProps };
