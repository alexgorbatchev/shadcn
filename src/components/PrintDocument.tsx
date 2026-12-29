import { useContext, useId, useState, type PropsWithChildren, type ReactElement, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useIsomorphicLayoutEffect } from "usehooks-ts";
import { DensityContext } from "../density/DensityContext.js";
import { DEFAULT_THEME_PRESET } from "../theme/constants.js";
import { ThemeContext } from "../theme/ThemeContext.js";
import { cn } from "../utils/cn.js";
import { Heading } from "./Heading.js";

/** What a `PrintDocument` and each `PrintSection` in it take. */
interface IPrintDocumentProps {
  title: string;
  /** One line under the title, such as the dates the document or the section covers. */
  description?: ReactNode;
  children?: ReactNode;
}

/**
 * What the page prints instead of itself. Nothing shows on screen. While it is mounted, every way of printing the page,
 * from `window.print()` to the browser's own command, prints this document alone on white paper, in the light palette
 * and at one text size whatever the app's theme and density. Its parts flow as blocks, because browsers other than
 * Chromium break flex and grid containers between pages poorly.
 */
function PrintDocument({ title, description, children }: IPrintDocumentProps): ReactElement | null {
  const preset = useContext(ThemeContext)?.preset ?? DEFAULT_THEME_PRESET;
  const [body, setBody] = useState<HTMLElement | null>(null);
  // The server has no body to print into, and the first client render has to match it.
  useIsomorphicLayoutEffect(() => setBody(document.body), []);
  if (!body) return null;

  return createPortal(
    <DensityContext.Provider value="comfortable">
      <div
        data-slot="print-document"
        data-theme="light"
        data-theme-preset={preset}
        data-density="comfortable"
        className="hidden font-sans text-base leading-normal text-foreground print:block"
      >
        <header className="mb-6">
          <Heading level={1} size="2xl">
            {title}
          </Heading>
          {description != null && <div className="mt-1 text-muted-foreground">{description}</div>}
        </header>
        {children}
      </div>
    </DensityContext.Provider>,
    body,
  );
}

/** A titled part of a `PrintDocument`. Its title never ends a page without the first of its content. */
function PrintSection({ title, description, children }: IPrintDocumentProps): ReactElement {
  const titleId = useId();
  return (
    <section data-slot="print-section" aria-labelledby={titleId} className="mt-8 first-of-type:mt-0">
      <div className="mb-3 break-inside-avoid break-after-avoid border-b border-foreground pb-1.5">
        <Heading level={2} size="lg" id={titleId}>
          {title}
        </Heading>
        {description != null && <div className="text-sm text-muted-foreground">{description}</div>}
      </div>
      {children}
    </section>
  );
}

interface IPrintEntryProps {
  /** A short mark before the entry, such as its number. */
  marker?: ReactNode;
  /** A column before the title, such as a time. Pass an empty string to keep the column where one entry has no value. */
  lead?: ReactNode;
  title: string;
  /** A value at the end of the title's line, such as a price. */
  trailing?: ReactNode;
  children?: ReactNode;
}

/** One record in a `PrintSection`. A page break never splits it. */
function PrintEntry({ marker, lead, title, trailing, children }: IPrintEntryProps): ReactElement {
  return (
    <div data-slot="print-entry" className="break-inside-avoid py-2">
      <div
        className={cn(
          "grid items-baseline gap-x-4",
          lead === undefined
            ? "grid-cols-[2rem_minmax(0,1fr)_auto]"
            : "grid-cols-[2rem_minmax(0,10rem)_minmax(0,1fr)_auto]",
        )}
      >
        <div className="font-semibold tabular-nums">{marker}</div>
        {lead !== undefined && <div className="tabular-nums">{lead}</div>}
        <Heading level={3} size="base">
          {title}
        </Heading>
        <div className="text-end tabular-nums">{trailing}</div>
        {children != null && (
          <div
            className={cn(
              "mt-1 flex min-w-0 flex-col gap-1 text-sm wrap-anywhere text-muted-foreground",
              lead === undefined ? "col-start-2 col-end-4" : "col-start-3 col-end-5",
            )}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * A line between two entries, such as the way from one to the next. It stays on the page of the entry above it, or, right
 * under a section's title, on the page of the entry below it.
 */
function PrintNote({ children }: PropsWithChildren): ReactElement {
  return (
    <div
      data-slot="print-note"
      className="ms-12 break-before-avoid break-inside-avoid border-s-2 nth-2:break-after-avoid border-border ps-3 text-sm text-muted-foreground"
    >
      {children}
    </div>
  );
}

interface IPrintLinkProps {
  /** What the address is for, such as "Book". */
  label: string;
  href: string;
}

/** An address written out so it can be used from paper. In a saved PDF it is also a link. */
function PrintLink({ label, href }: IPrintLinkProps): ReactElement {
  return (
    <div data-slot="print-link">
      {label}:{" "}
      <a href={href} className="text-foreground">
        {href.replace(/^(https?:\/\/|mailto:|tel:)/i, "").replace(/\/$/, "")}
      </a>
    </div>
  );
}

export { PrintDocument, PrintSection, PrintEntry, PrintNote, PrintLink };
export type { IPrintDocumentProps, IPrintEntryProps, IPrintLinkProps };
