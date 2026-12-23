let playing: WeakRef<HTMLMediaElement> | undefined;

/**
 * Makes this the one audio element playing: pauses whichever claimed playback before it. AudioPlayer and
 * AudioClipButton call it when they start; call it from the `onPlay` of an audio element of your own to join them.
 */
export function claimAudioPlayback(media: HTMLMediaElement): void {
  const previous = playing?.deref();
  playing = new WeakRef(media);
  if (previous !== media) previous?.pause();
}
