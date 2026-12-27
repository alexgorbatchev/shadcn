/** An icon that does not stand on the first line of the text beside it. */
export interface IMisalignedIcon {
    icon: Element;
    /** The text the icon belongs to. */
    text: string;
    /** How far the icon's centre is below (positive) or above (negative) the middle of the first line, in pixels. */
    offset: number;
}
export interface IIconAlignmentOptions {
    /**
     * The largest accepted distance in pixels. Defaults to 1.25: browsers round the height of each font to whole pixels, so
     * two text sizes on one baseline can put a well-placed icon slightly more than a pixel from the smaller one.
     */
    tolerance?: number;
    /** Icons to leave out, such as those of a layout that centres a picture on purpose. */
    ignore?: string;
}
/** Finds the icons in an element that do not stand on the first line of the text beside them. */
export declare function findMisalignedIcons(root: Element, { tolerance, ignore }?: IIconAlignmentOptions): IMisalignedIcon[];
/** Fails with a list of every icon in an element that left the first line of its text. For a browser with layout. */
export declare function assertIconAlignment(root: Element, options?: IIconAlignmentOptions): void;
