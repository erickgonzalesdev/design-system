import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

export async function resolveSource(src) {
  if (/^https?:\/\//.test(src) || src.startsWith("git@")) {
    const dir = mkdtempSync(join(tmpdir(), "dsds-site-"));
    const cloned = spawnSync("git", ["clone", "--depth", "1", src, dir], { stdio: "inherit" });
    if (cloned.status !== 0) throw new Error(`Could not clone ${src}`);
    return dir;
  }
  return src;
}
