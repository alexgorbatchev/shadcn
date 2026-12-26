import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import { AnalyticsLink } from "../../analytics/AnalyticsLink.js";
import { ExternalLinkIcon } from "lucide-react";
import { collapsePanel, fieldInteractive } from "./constants.js";
import { IconText } from "../../IconText.js";
import { IconSlot } from "../../IconSlot.js";
import { SourceGlyph } from "./SourceGlyph.js";
import type { JSX } from "react";
import { TriggerChevron } from "./TriggerChevron.js";
import { cn } from "../../../utils/cn.js";
import { Collapsible } from "../../Collapsible.js";
import { CollapsibleContent } from "../../Collapsible.js";
import { CollapsibleTrigger } from "../../Collapsible.js";
import { mono } from "./constants.js";
import { hostOf, safeHref } from "../utils/href.js";
import { formatPublishedAt } from "../utils/formatPublishedAt.js";
export interface ISource {
  domain?: string | undefined;
  title: string;
  url?: string | undefined;
  snippet?: string | undefined;
  author?: string | undefined;
  publishedAt?: string | undefined;
}
export interface ISourcesProps {
  sources: readonly ISource[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  layout?: "grid" | "list" | undefined;
  hideTrigger?: boolean | undefined;
  locale?: string | undefined;
}
const displayDomain = (source: ISource) => source.domain || hostOf(source.url);
export function Sources({
  sources,
  open,
  onOpenChange,
  layout = "grid",
  hideTrigger = false,
  locale = "en-US",
}: ISourcesProps): JSX.Element {
  const badgeDomains = sources
    .map(displayDomain)
    .filter((domain): domain is string => domain !== undefined)
    .slice(0, 3);
  return (
    <Collapsible
      data-testid="Sources"
      data-slot="sources"
      data-layout={layout}
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      render={<div className={cn("w-full max-w-sm")} />}
    >
      {hideTrigger ? null : (
        <CollapsibleTrigger
          render={
            <AnalyticsButton
              component="Sources"
              type="button"
              className={cn(
                fieldInteractive,
                "group/trigger text-muted-foreground hover:text-foreground inline-flex w-fit items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm outline-none focus-visible:ring-(length:--focus-line) focus-visible:ring-focus",
              )}
            />
          }
        >
          {badgeDomains.length > 0 ? (
            <span aria-hidden className="flex -space-x-1">
              {badgeDomains.map((domain, index) => (
                <span
                  key={`${domain}-${index}`}
                  data-slot="sources-badge"
                  className="rounded-sm bg-secondary ring-1 ring-secondary"
                >
                  <SourceGlyph domain={domain} />
                </span>
              ))}
            </span>
          ) : null}
          <span>Sources</span>
          <span className={cn(mono, "text-muted-foreground tabular-nums")}>{sources.length}</span>
          <TriggerChevron closed="down" />
        </CollapsibleTrigger>
      )}
      <CollapsibleContent render={<div className={cn(collapsePanel, "@container outline-none")} />}>
        <div className={layout === "list" ? "flex flex-col pt-2.5" : "grid grid-cols-1 gap-2 pt-2.5 @sm:grid-cols-2"}>
          {sources.map((source, index) => {
            const domain = displayDomain(source);
            const href = safeHref(source.url);
            const publishedAt = formatPublishedAt(source.publishedAt, locale);
            const hasMeta = Boolean(source.author) || publishedAt !== undefined;
            const cardClassName = cn(
              "flex flex-col rounded-md",
              layout === "list"
                ? "gap-1 px-2.5 py-1.5"
                : "gap-1.5 border border-frame-edge bg-card p-3 text-card-foreground",
            );
            const glyph = <SourceGlyph domain={domain ?? source.title} />;
            const linkMark = href ? (
              <IconSlot text="base" className={cn(layout !== "list" && "leading-snug")}>
                <ExternalLinkIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
              </IconSlot>
            ) : null;
            const details = (
              <>
                {source.snippet ? (
                  <span className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">{source.snippet}</span>
                ) : null}
                {hasMeta ? (
                  <span className="text-muted-foreground text-sm wrap-anywhere">
                    {source.author}
                    {source.author && publishedAt ? "\u00a0· " : null}
                    {publishedAt ? <span className="whitespace-nowrap">{publishedAt}</span> : null}
                  </span>
                ) : null}
              </>
            );
            const content =
              layout === "list" ? (
                <>
                  <div className="flex min-w-0 items-start gap-2.5">
                    <IconSlot text="base">{glyph}</IconSlot>
                    <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5">
                      <span
                        className={cn(
                          "text-foreground min-w-0 grow truncate text-base",
                          href && "underline underline-offset-2",
                        )}
                      >
                        {source.title}
                      </span>
                      {domain ? (
                        <span className={cn(mono, "text-muted-foreground min-w-0 truncate")}>{domain}</span>
                      ) : null}
                    </span>
                    {linkMark}
                  </div>
                  {source.snippet || hasMeta ? (
                    <div className="flex min-w-0 flex-col gap-1 ps-6.5">{details}</div>
                  ) : null}
                </>
              ) : (
                <>
                  {domain ? (
                    <IconText
                      inline={false}
                      line="text"
                      gap="sm"
                      truncate
                      startEnhancer={glyph}
                      className={cn(mono, "text-muted-foreground")}
                    >
                      {domain}
                    </IconText>
                  ) : null}
                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex justify-between gap-2">
                      <span
                        className={cn(
                          "text-foreground line-clamp-2 text-base leading-snug font-medium",
                          href && "underline underline-offset-2",
                        )}
                      >
                        {source.title}
                      </span>
                      {linkMark}
                    </div>
                    {details}
                  </div>
                </>
              );
            if (href) {
              return (
                <AnalyticsLink
                  component="Sources"
                  key={`${source.url ?? source.domain ?? source.title}-${index}`}
                  data-slot="source-card"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    cardClassName,
                    "outline-none transition-colors hover:bg-foreground/[0.03] focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-inset motion-reduce:transition-none",
                  )}
                >
                  {content}
                  <span className="sr-only">(opens in a new tab)</span>
                </AnalyticsLink>
              );
            }
            return (
              <div
                key={`${source.url ?? source.domain ?? source.title}-${index}`}
                data-slot="source-card"
                className={cardClassName}
              >
                {content}
              </div>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
