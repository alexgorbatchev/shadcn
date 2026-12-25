export function categoryLabel(category: string): string {
  return category
    .split("/")
    .map((part) =>
      part === "assistant-ui" ? "Assistant UI" : part[0].toUpperCase() + part.slice(1).replaceAll("-", " "),
    )
    .join(" / ");
}
