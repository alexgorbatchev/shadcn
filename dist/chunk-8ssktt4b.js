import {
  AnalyticsContext
} from "./chunk-7ny0vyek.js";

// src/hooks/useAnalyticsEnabled.ts
import { useContext } from "react";
function useAnalyticsEnabled(analytics) {
  return useContext(AnalyticsContext)?.enabled === true && analytics !== false;
}

export { useAnalyticsEnabled };
