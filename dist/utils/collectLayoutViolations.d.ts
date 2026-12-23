export interface ILayoutViolation {
    boundary: Element;
    element: Element;
    edge: "left" | "right" | "top" | "bottom";
    overflow: number;
    message: string;
}
/** Checks marked boundaries in the supplied root, including the root itself.
 * data-layout-boundary="x" or "y" checks only that axis; an empty value checks both.
 * Native scroll viewports permit displacement along their scrolling axes.
 * data-layout-exclude requires a descriptive reason and excludes an intentional escape.
 */
export declare function collectLayoutViolations(root: Document | Element, tolerance?: number): ILayoutViolation[];
