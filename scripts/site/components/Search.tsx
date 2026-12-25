import { useEffect, useState, type ReactElement } from "react";
import { BookOpenIcon, BoxIcon, SearchIcon } from "lucide-react";
import { Button } from "../../../src/components/Button";
import { Kbd } from "../../../src/components/Kbd";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../../src/components/command";
import { NAVIGATION } from "../constants";
import { categoryLabel } from "../categoryLabel";
import { commandScore, componentMatch } from "../componentMatch";
import type { ISiteProps } from "../types";

export function Search({ root, site }: Pick<ISiteProps, "root" | "site">): ReactElement {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [shortcut, setShortcut] = useState<string>();
  useEffect(() => {
    setShortcut(/Mac|iPhone|iPad/.test(navigator.platform) ? "Cmd K" : "Ctrl K");
    function onKeyDown(event: KeyboardEvent): void {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
  return (
    <>
      <Button
        variant="outline"
        size="lg"
        hitArea="large"
        align="start"
        disabled={!shortcut}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        className="search-trigger"
        onClick={() => setOpen(true)}
      >
        <SearchIcon aria-hidden data-icon="inline-start" />
        <span className="max-[521px]:sr-only">Search docs</span> <Kbd>{shortcut ?? "Ctrl K"}</Kbd>
      </Button>
      <CommandDialog
        size="wide"
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setQuery("");
        }}
        title="Search documentation"
        description="Find a component or guide."
        showCloseButton
      >
        <Command label="Search documentation" filter={commandScore}>
          <CommandInput value={query} onValueChange={setQuery} placeholder="Search components and guides…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Guides">
              {NAVIGATION.map(({ name, path }) => (
                <CommandItem
                  key={path}
                  value={name}
                  keywords={path === "docs/" ? ["install", "getting started"] : []}
                  onSelect={() => window.location.assign(root + path)}
                >
                  <BookOpenIcon aria-hidden />
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Components">
              {site.components.map((entry) => {
                const { name, path, category, exports } = entry;
                const match = componentMatch(entry, query);
                return (
                  <CommandItem
                    key={path}
                    value={`${name} ${category}`}
                    keywords={[name, category, ...exports]}
                    onSelect={() => window.location.assign(root + path)}
                  >
                    <BoxIcon aria-hidden />
                    <span className="grid min-w-0 flex-1 gap-x-3 sm:grid-cols-[1fr_auto] sm:items-baseline">
                      <span className="wrap-anywhere">
                        {name}
                        {match && match !== name && (
                          <span className="block text-xs text-muted-foreground">{match}</span>
                        )}
                      </span>
                      <span className="text-xs text-muted-foreground">{categoryLabel(category)}</span>
                    </span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
