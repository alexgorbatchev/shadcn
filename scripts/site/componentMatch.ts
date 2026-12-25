import { defaultFilter } from "cmdk";
import type { IComponentLink } from "./types";

function normalize(value: string): string {
  return value.toLowerCase().replaceAll(/[\s/-]/g, "");
}

// Score exports independently. Concatenating every public part lets a fuzzy match
// span unrelated names, especially in large families like Sidebar.
export function commandScore(value: string, query: string, keywords: string[] = []): number {
  const search = normalize(query);
  return Math.max(...[value, ...keywords].map((term) => defaultFilter(normalize(term), search)));
}

// Return the matching export when a search would otherwise show an unexplained parent component.
export function componentMatch({ name, category, exports }: IComponentLink, query: string): string | undefined {
  const search = normalize(query);
  if (normalize(name).includes(search) || normalize(category).includes(search)) return name;
  return exports.find((value) => normalize(value).includes(search));
}
