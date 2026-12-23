import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import type { HeadingSize } from "./Heading.js";
type PageIntroHighlight = {
    title: string;
    description: ReactNode;
    icon?: ReactNode;
};
type PageIntroProps = IDensityProps & {
    title: string;
    /** The title's visual size. Defaults to `2xl`; match the app's page titles with a display size such as `3xl`. */
    titleSize?: HeadingSize;
    /** Props for the title's `h1`, such as a `ref` and `tabIndex={-1}` so the app can move focus to it. */
    headingProps?: Omit<ComponentProps<"h1">, "children">;
    /** One inviting sentence on what this page is for. */
    description: ReactNode;
    /** Context above the page title without introducing another heading. */
    eyebrow?: ReactNode;
    /** Decorative mark for the page; hidden from assistive technology. */
    icon?: ReactNode;
    actions?: ReactNode;
    /** Short items naming what people can do here, laid out in as many columns as the intro's width allows. */
    highlights?: readonly PageIntroHighlight[];
};
declare function PageIntro({ title, titleSize, headingProps, description, eyebrow, icon, actions, highlights, density, }: PageIntroProps): ReactElement;
export { PageIntro };
export type { PageIntroHighlight, PageIntroProps };
