import { REPO_URL } from "../site";

const LAST_RELEASE = `${REPO_URL}/releases/latest`;

/** Downloads the installer for the system of the visitor. */
export function GET(request: Request) {
  const installer = installerFor(request.headers.get("user-agent") ?? "");
  const url = installer ? `${LAST_RELEASE}/download/${installer}` : LAST_RELEASE;
  return new Response(null, { status: 307, headers: { Location: url, "Cache-Control": "no-store" } });
}

/** The names are in the release workflow of cyrano-desktop. A phone has none: it gets the page with all of them. */
function installerFor(agent: string) {
  if (/Android|iPhone|iPad/.test(agent)) return null;
  if (agent.includes("Windows")) return "Cyrano-setup-x64.exe";
  if (agent.includes("Macintosh")) return "Cyrano-macos.dmg";
  if (/Ubuntu|Debian/.test(agent)) return "Cyrano-linux-x64.deb";
  // Most browsers do not say which Linux it is, and the AppImage runs on all of them.
  if (agent.includes("Linux")) return "Cyrano-linux-x64.AppImage";
  return null;
}
