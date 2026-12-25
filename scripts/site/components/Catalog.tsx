import { useState, type ReactElement } from "react";
import { ChevronRightIcon } from "lucide-react";
import { SearchField } from "../../../src/components/SearchField";
import { categoryLabel } from "../categoryLabel";
import { componentMatch } from "../componentMatch";
import type { ISiteProps } from "../types";

export function Catalog({ site, root }: Pick<ISiteProps, "site" | "root">): ReactElement {
  const [query, setQuery] = useState("");
  const search = query.trim();
  const matches = site.components.flatMap((entry) => {
    const match = componentMatch(entry, search);
    return match ? [{ ...entry, part: match === entry.name ? undefined : match }] : [];
  });
  const groups = Array.from(Map.groupBy(matches, (item) => item.category));
  return (
    <div className="catalog page">
      <header className="catalog-title">
        <div>
          <h1>Components</h1>
          <p className="intro" role="status">
            {search
              ? `${matches.length} of ${site.components.length} references`
              : `${site.components.length} references across ${groups.length} groups`}
          </p>
        </div>
        <SearchField
          className="w-full sm:w-80"
          density="touch"
          label="Filter components"
          placeholder="Filter by name or group…"
          value={query}
          onValueChange={setQuery}
        />
      </header>
      {matches.length === 0 && <p>No matching components. Try another name or clear the filter.</p>}
      {groups.map(([category, entries]) => (
        <section className="category" key={category} id={category}>
          <h2>{categoryLabel(category)}</h2>
          <div>
            {entries.map(({ path, name, part }) => (
              <a href={root + path} key={path}>
                <span>
                  {name}
                  {part && <span className="block text-xs text-muted-foreground">{part}</span>}
                </span>
                <ChevronRightIcon aria-hidden />
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
