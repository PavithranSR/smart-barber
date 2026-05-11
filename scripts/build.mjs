import { mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const tempDir = path.join(process.cwd(), ".tmp");

if (!existsSync(tempDir)) {
  mkdirSync(tempDir, { recursive: true });
}

const env = {
  ...process.env,
  HOME: tempDir,
  USERPROFILE: tempDir,
  HOMEDRIVE: process.platform === "win32" ? "" : process.env.HOMEDRIVE,
  HOMEPATH: process.platform === "win32" ? "" : process.env.HOMEPATH,
  TMPDIR: tempDir,
  TEMP: tempDir,
  TMP: tempDir,
};

const prismaCmd = "prisma";
const nextCmd = "next";
const useShell = process.platform === "win32";

const prisma = spawnSync(prismaCmd, ["generate"], {
  stdio: "inherit",
  env,
  shell: useShell,
});

if (prisma.status !== 0) {
  if (prisma.error) {
    console.error(prisma.error);
  }
  process.exit(prisma.status ?? 1);
}

const next = spawnSync(nextCmd, ["build"], {
  stdio: "inherit",
  env,
  shell: useShell,
});

if (next.error) {
  console.error(next.error);
}

process.exit(next.status ?? 1);
