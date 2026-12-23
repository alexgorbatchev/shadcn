/** How long the next key of a sequence such as `G H` may take. */
export const SEQUENCE_TIMEOUT_MS = 1_500;

/** Punctuation and digit positions, which type a character like the letter positions do. */
export const CHARACTER_CODES =
  /^(Key[A-Z]|Digit\d|Backquote|Minus|Equal|BracketLeft|BracketRight|Backslash|Semicolon|Quote|Comma|Period|Slash|Intl(Backslash|Ro|Yen))$/;
