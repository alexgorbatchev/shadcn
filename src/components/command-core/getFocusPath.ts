// Told apart by shape: elements of another window, such as a picture-in-picture one, are not instances of this
// window's `Element`.
function isElement(target: object): target is Element {
  return "closest" in target;
}

function isShadowRoot(node: Node): node is ShadowRoot {
  return "host" in node;
}

function getParent(element: Element): Element | null {
  if (element.parentElement) return element.parentElement;
  const root = element.getRootNode();
  return isShadowRoot(root) ? root.host : null;
}

/** An element and everything around it, innermost first, across shadow roots. */
export function getFocusPath(target: EventTarget | null | undefined): readonly Element[] {
  const path: Element[] = [];
  let element = target && isElement(target) ? target : null;
  while (element) {
    path.push(element);
    element = getParent(element);
  }
  return path;
}
