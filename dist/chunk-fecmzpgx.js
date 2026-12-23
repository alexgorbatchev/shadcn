// src/components/image-viewer/hooks/useElementSize.ts
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useState } from "react";
function useElementSize(target) {
  const [size, setSize] = useState();
  useIsoLayoutEffect(() => {
    const element = target && "current" in target ? target.current : target;
    if (!element)
      return;
    const measure = () => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      setSize((current) => current?.width === width && current.height === height ? current : { width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);
  return target ? size : undefined;
}

export { useElementSize };
