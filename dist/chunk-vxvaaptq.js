// src/components/assistant-ui/hooks/useReceiptFocus.ts
import { useLayoutEffect, useRef } from "react";
function useReceiptFocus(handlers = {}) {
  const focusedElementRef = useRef(null);
  const receiptRef = useRef(null);
  useLayoutEffect(() => {
    const focusedElement = focusedElementRef.current;
    const receipt = receiptRef.current;
    if (!focusedElement || focusedElement.isConnected || !receipt)
      return;
    focusedElementRef.current = null;
    const document = receipt.ownerDocument;
    const root = receipt.getRootNode();
    const isFocusUnclaimed = document.activeElement === document.body || root instanceof ShadowRoot && root.activeElement === null && document.activeElement === root.host;
    if (isFocusUnclaimed)
      receipt.focus({ preventScroll: true });
  });
  return {
    receiptRef,
    focusHandlers: {
      onFocusCapture: (event) => {
        handlers.onFocusCapture?.(event);
        if (event.target instanceof HTMLElement)
          focusedElementRef.current = event.target;
      },
      onBlurCapture: (event) => {
        handlers.onBlurCapture?.(event);
        if (event.target.isConnected && !event.currentTarget.contains(event.relatedTarget ?? event.currentTarget.ownerDocument.activeElement)) {
          focusedElementRef.current = null;
        }
      }
    }
  };
}

export { useReceiptFocus };
