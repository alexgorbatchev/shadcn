// src/hooks/useAnalytics.ts
import { useContext } from "react";

// src/analytics/AnalyticsContext.ts
import { createContext } from "react";
var AnalyticsContext = createContext(null);

// src/hooks/useAnalytics.ts
function useAnalytics2(component, analytics) {
  const context = useContext(AnalyticsContext);
  return (detail, source) => {
    if (!context || analytics === false)
      return;
    context.send({
      ...detail,
      schemaVersion: 1,
      component,
      ...analytics?.id === undefined ? {} : { id: analytics.id },
      scope: context.scope,
      properties: { ...context.properties, ...analytics?.properties }
    }, source);
  };
}

export { AnalyticsContext, useAnalytics2 };
