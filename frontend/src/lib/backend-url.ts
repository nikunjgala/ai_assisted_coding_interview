import { env } from "~/env";

const CODESPACE_PORT_FORWARDING_DOMAIN = "app.github.dev";

/**
 * Builds a URL to a backend port. Locally this is http://localhost:<port>. In a GitHub
 * Codespace (NEXT_PUBLIC_CODESPACE_NAME set), it's routed through the forwarded
 * https://<codespace-name>-<port>.app.github.dev domain instead, since the browser can't
 * reach the container's localhost directly.
 */
export function getBackendUrl(port: number, path = ""): string {
  const base = env.NEXT_PUBLIC_CODESPACE_NAME
    ? `https://${env.NEXT_PUBLIC_CODESPACE_NAME}-${port}.${CODESPACE_PORT_FORWARDING_DOMAIN}`
    : `http://localhost:${port}`;

  return path ? `${base}/${path.replace(/^\//, "")}` : base;
}
