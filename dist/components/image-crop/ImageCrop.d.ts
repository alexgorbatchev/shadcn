import type { IAnalyticsProps } from "../../analytics/types.js";
import { type ReactCropProps } from "react-image-crop";
import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
type ImageCropProps = IAnalyticsProps & ReactCropProps & IDensityProps;
/** Import react-image-crop/dist/ReactCrop.css alongside the package theme. */
declare function ImageCrop({ analytics, className, density, ...props }: ImageCropProps): ReactElement;
export { ImageCrop };
export type { ImageCropProps };
export { centerCrop, makeAspectCrop, convertToPixelCrop, convertToPercentCrop, cropToCanvas, cropToImg, } from "react-image-crop";
export type { Crop, PixelCrop, PercentCrop } from "react-image-crop";
