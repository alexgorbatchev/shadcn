/** Whether `play()` was refused because the browser saw no press it trusts, which another press resolves. */
export function isPlaybackBlocked(error: unknown): boolean {
  return error instanceof DOMException && error.name === "NotAllowedError";
}
