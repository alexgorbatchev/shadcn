import {
  AnalyticsContext
} from "./chunk-r4m2rwnx.js";

// src/hooks/useAnalyticsEnabled.ts
import { useContext } from "react";
function useAnalyticsEnabled(analytics) {
  return useContext(AnalyticsContext)?.enabled === true && analytics !== false;
}

export { useAnalyticsEnabled };
