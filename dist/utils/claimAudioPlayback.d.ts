/**
 * Makes this the one audio element playing: pauses whichever claimed playback before it. AudioPlayer and
 * AudioClipButton call it when they start; call it from the `onPlay` of an audio element of your own to join them.
 */
export declare function claimAudioPlayback(media: HTMLMediaElement): void;
