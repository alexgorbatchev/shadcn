import type { DurationOptions, DurationStyle } from "./types.js";

type UnitName = "day" | "hour" | "minute" | "second";

const UNIT_LABELS: Record<Exclude<DurationStyle, "clock">, Record<UnitName, string>> = {
  short: { day: " d", hour: " hr", minute: " min", second: " sec" },
  narrow: { day: "d", hour: "h", minute: "m", second: "s" },
};

function formatClock(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${seconds}` : `${minutes}:${seconds}`;
}

/**
 * A length of time given in milliseconds, in its two largest units: "2 d 4 hr", "1 hr 5 min", "5 min 3 sec". Rounds
 * down, so a duration never reads longer than it was. Returns an empty string for a value that is not a number, and
 * treats a negative one as zero.
 */
export function formatDuration(
  milliseconds: number,
  { style = "short", smallestUnit = "second" }: DurationOptions = {},
): string {
  if (!Number.isFinite(milliseconds)) return "";
  const totalSeconds = Math.floor(Math.max(0, milliseconds) / 1000);
  if (style === "clock") return formatClock(totalSeconds);

  const labels = UNIT_LABELS[style];
  const units: (readonly [UnitName, number])[] = [
    ["day", Math.floor(totalSeconds / 86_400)],
    ["hour", Math.floor((totalSeconds % 86_400) / 3600)],
    ["minute", Math.floor((totalSeconds % 3600) / 60)],
  ];
  if (smallestUnit === "second") units.push(["second", totalSeconds % 60]);

  const first = units.findIndex(([, count]) => count > 0);
  if (first === -1) return milliseconds > 0 ? `< 1${labels[smallestUnit]}` : `0${labels[smallestUnit]}`;
  return units
    .slice(first, first + 2)
    .filter(([, count]) => count > 0)
    .map(([unit, count]) => `${count}${labels[unit]}`)
    .join(" ");
}
