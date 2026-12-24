import type { JSX } from "react";
import { DecorativeSpinner } from "./DecorativeSpinner.js";

/** What an image's frame shows while the image is generated. */
export function ImageGeneratingLabel(): JSX.Element {
  return (
    <span
      data-testid="ImageGeneratingLabel"
      role="status"
      className="flex items-center gap-2 text-sm text-muted-foreground"
    >
      <DecorativeSpinner />
      Generating image
    </span>
  );
}
