export const REPO_URL = "https://github.com/manelgdume/cyrano-desktop";

// The installers of the last release. Their names are in the release workflow of cyrano-desktop.
const LAST_RELEASE = `${REPO_URL}/releases/latest/download`;

export const DOWNLOADS = [
  { system: "Windows", name: "Windows", url: `${LAST_RELEASE}/Cyrano-setup-x64.exe` },
  { system: "macOS", name: "macOS", url: `${LAST_RELEASE}/Cyrano-macos.dmg` },
  { system: "Linux", name: "Linux", url: `${LAST_RELEASE}/Cyrano-linux-x64.AppImage` },
  { system: "Debian", name: "Debian and Ubuntu", url: `${LAST_RELEASE}/Cyrano-linux-x64.deb` },
] as const;
