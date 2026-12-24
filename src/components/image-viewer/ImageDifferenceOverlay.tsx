import type { ReactElement } from "react";
import type { IImageDiff } from "./types.js";
import { ImageRegionMarker } from "./ImageRegionMarker.js";

interface IImageDifferenceOverlayProps {
  diff: IImageDiff;
  /** Index of the currently stepped-to changed region, emphasized more strongly than the rest. */
  activeIndex?: number;
}

const REGION_PADDING_PX = 8;

/** What an outline draws outside its region: a 1px gap, a 3px line and the start of its halo. */
const OUTLINE_REACH = "5px";

/**
 * Where a region starts and how long it runs along one axis. At the image's edge the region draws in by the width of
 * its outline, so a stage that ends there never cuts a side off.
 */
function getSpan(start: number, length: number, total: number): { start: string; length: string } {
  const [from, to] = [(start / total) * 100, ((start + length) / total) * 100];
  const startEdge = `max(${OUTLINE_REACH}, ${from}%)`;
  return { start: startEdge, length: `calc(min(100% - ${OUTLINE_REACH}, ${to}%) - ${startEdge})` };
}

/** Expands a diff bounding box outward so dashed strokes stay clear of changed text glyphs at low zoom. */
function padRegion(
  region: { x: number; y: number; width: number; height: number },
  diff: { width: number; height: number },
): { x: number; y: number; width: number; height: number } {
  const left = Math.max(0, region.x - REGION_PADDING_PX);
  const top = Math.max(0, region.y - REGION_PADDING_PX);
  const right = Math.min(diff.width, region.x + region.width + REGION_PADDING_PX);
  const bottom = Math.min(diff.height, region.y + region.height + REGION_PADDING_PX);
  return { x: left, y: top, width: right - left, height: bottom - top };
}

/** Outlines changed regions over the after image box; percentages keep the outlines aligned at every zoom level. */
export function ImageDifferenceOverlay({ diff, activeIndex }: IImageDifferenceOverlayProps): ReactElement {
  return (
    <div data-slot="image-difference-overlay" aria-hidden="true" className="pointer-events-none absolute inset-0">
      {diff.regions.map((region, index) => {
        const padded = padRegion(region, diff);
        const horizontal = getSpan(padded.x, padded.width, diff.width);
        const vertical = getSpan(padded.y, padded.height, diff.height);
        return (
          <ImageRegionMarker
            key={`${region.x}:${region.y}:${region.width}:${region.height}`}
            data-slot="image-difference-region"
            variant="difference"
            active={index === activeIndex}
            region={{
              left: horizontal.start,
              top: vertical.start,
              width: horizontal.length,
              height: vertical.length,
            }}
          />
        );
      })}
    </div>
  );
}
