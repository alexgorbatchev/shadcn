import { cn } from "../../utils/cn.js";

/**
 * For a group of controls that fills a phone's line. Touch density pads controls too widely for such a group to fit, so
 * it is padded less there. Below 372px, or 336px in the other densities, its labels also need the room the icons beside
 * them would take: in touch density the zoom bar with icons is 322px wide, and a full-screen comparison leaves 50px less
 * than the screen.
 */
export const phoneControlClasses = cn(
  "in-data-[density=touch]:max-sm:[--ag-control-gap:6px] in-data-[density=touch]:max-sm:[--ag-control-x:10px]",
  "in-data-[density=touch]:max-[22.5rem]:[--ag-control-gap:4px]",
  "max-[21rem]:[&_[data-icon]]:hidden in-data-[density=touch]:max-[23.25rem]:[&_[data-icon]]:hidden",
);
