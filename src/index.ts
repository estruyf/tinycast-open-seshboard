import { closeMainWindow, getSelectedFinderItems, open, showHUD, showToast, Toast } from "@raycast/api";
import { execFile } from "node:child_process";
import { statSync } from "node:fs";
import { dirname } from "node:path";

// Folder of the front Finder window (the desktop when no window is open).
const FRONT_FINDER_FOLDER = `
tell application "Finder"
  if (count of Finder windows) > 0 then
    return POSIX path of (target of front Finder window as alias)
  else
    return POSIX path of (desktop as alias)
  end if
end tell`;

function runAppleScript(script: string): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile("/usr/bin/osascript", ["-e", script], (error, stdout, stderr) => {
      if (error) reject(new Error(stderr.trim() || error.message));
      else resolve(stdout.trim());
    });
  });
}

function asFolder(path: string): string {
  try {
    return statSync(path).isDirectory() ? path : dirname(path);
  } catch {
    return dirname(path);
  }
}

async function currentFolder(): Promise<string> {
  // A selected item in Finder wins: a folder opens as-is, a file opens its folder.
  try {
    const items = await getSelectedFinderItems();
    if (items.length > 0) return asFolder(items[0].path);
  } catch {
    // Finder is not frontmost or nothing is selected: fall back to its front window.
  }
  return runAppleScript(FRONT_FINDER_FOLDER);
}

export default async function main() {
  try {
    const folder = (await currentFolder()).replace(/(.)\/$/, "$1");
    await open(`seshboard://new-session?cwd=${encodeURIComponent(folder)}`);
    await closeMainWindow();
    await showHUD(`Opening ${folder} in Seshboard`);
  } catch (error) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Couldn't open in Seshboard",
      message: error instanceof Error ? error.message : String(error),
    });
  }
}
