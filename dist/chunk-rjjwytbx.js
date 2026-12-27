// src/density/DensityContext.ts
import { createContext } from "react";
var DensityContext = createContext("comfortable");

// src/hooks/useDensity.ts
import { useContext } from "react";
function useDensity(density) {
  const inheritedDensity = useContext(DensityContext);
  return density ?? inheritedDensity;
}

export { DensityContext, useDensity };
