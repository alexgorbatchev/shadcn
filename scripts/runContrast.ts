import { existsSync } from "node:fs";
import { mkdir, rename, rm, rmdir, stat, utimes } from "node:fs/promises";
import { dirname, join } from "node:path";
import { runTestCommand } from "./runTestCommand";

const DAY = 24 * 60 * 60 * 1000;
const WEEK = 7 * DAY;

export interface IContrastSchedule {
  marker: string;
  now: () => number;
  log: (message: string) => void;
}

async function contrastMarker(): Promise<string> {
  // Git lists the primary checkout first. A new linked worktree must not start a new weekly cycle.
  let root = process.cwd();
  if (existsSync(".git")) {
    const { stdout } = await runTestCommand(["git", "worktree", "list", "--porcelain", "-z"]);
    root = stdout.split("\0", 1)[0].slice("worktree ".length);
  }
  return join(root, ".state", "contrast-last-success");
}

async function nextRun(marker: string, now: number): Promise<number | undefined> {
  const file = Bun.file(marker);
  if (!(await file.exists())) return;
  const stamp = (await file.text()).trim();
  const last = Date.parse(stamp);
  if (Number.isFinite(last) && last <= now && new Date(last).toISOString() === stamp) return last + WEEK;
}

async function claimSweep(lock: string): Promise<boolean> {
  try {
    await mkdir(lock);
    return true;
  } catch (error) {
    if (!(error instanceof Error && "code" in error && error.code === "EEXIST")) throw error;
  }
  // Recover a day-old lock in place. Deleting it allows a second worktree to remove a new owner's lock.
  const current = await stat(lock, { throwIfNoEntry: false });
  if (!current?.isDirectory() || Date.now() - current.mtimeMs < DAY) return false;
  const recovery = `${lock}.recovery`;
  if (!(await claimSweep(recovery))) return false;
  try {
    const observed = await stat(lock, { throwIfNoEntry: false });
    if (observed?.mtimeMs !== current.mtimeMs) return false;
    const now = new Date();
    await utimes(lock, now, now);
    return true;
  } finally {
    await rmdir(recovery);
  }
}

export async function runContrast(
  mode: "weekly" | "manual",
  run: () => Promise<void>,
  schedule?: IContrastSchedule,
): Promise<void> {
  const { marker, now, log } = schedule ?? { marker: await contrastMarker(), now: Date.now, log: console.log };
  const lock = `${marker}.running`;
  await mkdir(dirname(marker), { recursive: true });
  const weekly = mode === "weekly";
  const ownsLock = await claimSweep(lock);
  if (weekly && !ownsLock) {
    log("[test-contrast] skipped, another sweep is in progress");
    return;
  }
  try {
    if (weekly) {
      const current = now();
      const due = await nextRun(marker, current);
      if (due !== undefined && current < due) {
        log(`[test-contrast] skipped, next due ${new Date(due).toISOString()}`);
        return;
      }
    }
    await run();
    const temporary = `${marker}.${Bun.randomUUIDv7()}`;
    try {
      await Bun.write(temporary, `${new Date(now()).toISOString()}\n`);
      await rename(temporary, marker);
    } finally {
      await rm(temporary, { force: true });
    }
  } finally {
    if (ownsLock) await rmdir(lock);
  }
}
