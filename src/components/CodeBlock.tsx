import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

const codeBlockVariants = cva(
  // Ligatures would draw `!=` or `->` as one sign, which misstates what a reader has to type.
  "m-0 block max-w-full min-w-0 rounded-sm border border-border bg-muted p-3 font-mono whitespace-pre-wrap text-foreground wrap-anywhere [font-variant-ligatures:none]",
  {
    variants: {
      size: {
        /** Source, logs and error output. */
        default: "text-xs",
        /** One address or prompt a person reads closely or copies by hand. */
        large: "text-sm",
      },
      maxHeight: {
        sm: "max-h-48",
        md: "max-h-96",
      },
    },
    defaultVariants: { size: "default" },
  },
);

type CodeBlockBaseProps = ComponentProps<"pre"> &
  IDensityProps & {
    size?: VariantProps<typeof codeBlockVariants>["size"];
  };

type CodeBlockProps = CodeBlockBaseProps &
  (
    | { maxHeight?: undefined }
    /** A block that scrolls takes keyboard focus, so it needs a name. */
    | { maxHeight: "sm" | "md"; "aria-label": string }
    | { maxHeight: "sm" | "md"; "aria-labelledby": string }
  );

/**
 * Text shown exactly as written: source, a command, an address, a prompt or error output. Line breaks and spaces stay,
 * and long lines wrap, so the block never widens its container. `maxHeight` stops at `sm` (12rem) or `md` (24rem) and
 * scrolls the rest, by keyboard too. Pair it with `CopyButton` when people take the text elsewhere.
 */
function CodeBlock({ size, maxHeight, density, className, ...props }: CodeBlockProps): ReactElement {
  const scrolls = maxHeight !== undefined;
  return (
    <pre
      data-density={density}
      data-slot="code-block"
      data-scroll={scrolls ? "native" : undefined}
      role={scrolls ? "region" : undefined}
      tabIndex={scrolls ? 0 : undefined}
      className={cn(
        codeBlockVariants({ size, maxHeight }),
        scrolls &&
          "overflow-y-auto overscroll-contain outline-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus",
        className,
      )}
      {...props}
    />
  );
}

export { CodeBlock, codeBlockVariants };
export type { CodeBlockProps };
