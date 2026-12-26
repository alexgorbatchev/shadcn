import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const annotationMarkerVariants = cva("absolute", {
  variants: {
    variant: {
      /** A commented passage: tinted, with a line under it. */
      text: "border-b-2 border-(--annotation) bg-[color-mix(in_srgb,var(--annotation)_15%,transparent)] forced-colors:border-[Highlight]",
      /** A whole element under a comment that is open or pointed at. */
      tint: "rounded-xs bg-[color-mix(in_srgb,var(--annotation)_15%,transparent)]",
      /** The line alone, along the bottom of a commented element. */
      line: "border-b-2 border-(--annotation) forced-colors:border-[Highlight]",
      /** What a jump landed on, in two tones that show against any colour. */
      target: "rounded-xs target-emphasis",
    },
    interactive: {
      // The line is 2px high, so its target reaches 4px past it on both sides.
      true: "pointer-events-auto cursor-pointer before:absolute before:inset-x-0 before:-inset-y-1 before:content-['']",
      false: "pointer-events-none",
    },
  },
  defaultVariants: { variant: "text", interactive: false },
});

/** Where a marker sits inside its positioned container, in CSS pixels or any CSS length. */
interface IAnnotationBox {
  left: number | string;
  top: number | string;
  width: number | string;
  height?: number | string;
}

type AnnotationMarkerProps = Omit<ComponentProps<"div">, "color"> & {
  variant?: NonNullable<VariantProps<typeof annotationMarkerVariants>["variant"]>;
  /** The marked box inside the positioned container. */
  box: IAnnotationBox;
  /** The colour of the line and the tint, such as an author's. The primary colour by default. */
  color?: string;
  /**
   * Takes the pointer, such as to open the comment. The marker stays hidden from assistive technology, so offer the
   * same action on a control people reach by keyboard.
   */
  interactive?: boolean;
};

/**
 * Marks a passage or an element from a layer above it, without touching the marked content: a commented range, the
 * element under an open comment, or the target of a jump. Place it with `box` in a positioned layer that covers the
 * content. Use `ImageRegionMarker` for a region of an image, whose outline has to show against any picture.
 */
function AnnotationMarker({
  variant = "text",
  box,
  color,
  interactive = false,
  className,
  style,
  ...props
}: AnnotationMarkerProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      data-slot="annotation-marker"
      data-variant={variant}
      className={cn("[--annotation:var(--primary)]", annotationMarkerVariants({ variant, interactive }), className)}
      style={{ ...style, ...box, ...(color === undefined ? {} : { "--annotation": color }) }}
      {...props}
    />
  );
}

export { AnnotationMarker, annotationMarkerVariants };
export type { AnnotationMarkerProps, IAnnotationBox };
