import type { ComponentProps, ReactElement } from "react";
import type { CarouselProps } from "./types.js";
import { Button } from "../Button.js";
declare function Carousel({ analytics, density, orientation, opts, setApi, plugins, className, children, onKeyDown, ...props }: CarouselProps): ReactElement;
declare function CarouselContent({ className, ...props }: ComponentProps<"div">): ReactElement;
declare function CarouselItem({ className, ...props }: ComponentProps<"div">): ReactElement;
/**
 * A row below the slides for `CarouselPrevious` and `CarouselNext`, which otherwise sit outside the carousel's edges.
 * Use it where the container clips what lies outside the carousel, such as a full-width carousel in a Card.
 */
declare function CarouselControls({ className, ...props }: ComponentProps<"div">): ReactElement;
declare function CarouselPrevious({ className, variant, size, disabled, onClick, children, hitArea, ...props }: ComponentProps<typeof Button>): ReactElement;
declare function CarouselNext({ className, variant, size, disabled, onClick, children, hitArea, ...props }: ComponentProps<typeof Button>): ReactElement;
export { Carousel, CarouselContent, CarouselItem, CarouselControls, CarouselPrevious, CarouselNext };
