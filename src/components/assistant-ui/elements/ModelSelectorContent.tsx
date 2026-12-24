import type { ComponentProps, ReactElement } from "react";
import { PopoverContent, PopoverTitle } from "../../Popover.js";
import { Command } from "../../command/Command.js";
import { useModelSelectorContext } from "../hooks/useModelSelectorContext.js";
import { ModelSelectorFocusAnchor } from "./ModelSelectorFocusAnchor.js";
import { ModelSelectorSearch } from "./ModelSelectorSearch.js";
import { ModelSelectorList } from "./ModelSelectorList.js";
import { ModelSelectorEffort } from "./ModelSelectorEffort.js";
export interface IModelSelectorContentProps extends Omit<ComponentProps<typeof PopoverContent>, "className" | "style"> {
  searchable?: boolean;
}
export function ModelSelectorContent({
  align = "start",
  side = "bottom",
  searchable,
  children,
  ...props
}: IModelSelectorContentProps): ReactElement {
  const { value } = useModelSelectorContext();
  const isUnfiltered = searchable === false || (!searchable && children === undefined);
  return (
    <PopoverContent
      {...props}
      data-slot="model-selector-content"
      align={align}
      side={side}
      // The command panel brings its own insets, so its rows sit as close to the frame as a menu's.
      className="gap-0 p-0"
    >
      <div className="sr-only">
        <PopoverTitle>Choose model</PopoverTitle>
      </div>
      <Command className="p-0" label="Model" shouldFilter={!isUnfiltered} defaultValue={value}>
        {isUnfiltered && <ModelSelectorFocusAnchor />}
        {children ?? (
          <>
            {searchable && <ModelSelectorSearch />}
            <ModelSelectorList />
            <ModelSelectorEffort />
          </>
        )}
      </Command>
    </PopoverContent>
  );
}
