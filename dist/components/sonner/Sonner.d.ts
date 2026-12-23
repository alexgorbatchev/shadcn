import type { IAnalyticsProps } from "../../analytics/types.js";
import type { ReactElement } from "react";
import type { ToasterProps } from "sonner";
import type { IDensityProps } from "../../density/types.js";
interface ISonnerLiveProps {
    /**
     * Render the notifications section as a polite live region. Defaults to true. Pass false when the
     * application announces each toast through its own live region, so screen readers hear it once.
     */
    live?: boolean;
}
type SonnerProps = Omit<ToasterProps, "containerLive"> & ISonnerLiveProps & IDensityProps & IAnalyticsProps;
declare function Sonner({ analytics, density, className, toastOptions, icons, theme, dir, expand, live, style, ...props }: SonnerProps): ReactElement;
export { Sonner, Sonner as SonnerToaster, Sonner as Toaster };
export { toast } from "sonner";
