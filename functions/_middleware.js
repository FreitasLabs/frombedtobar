// Pages serves the repo root, and _redirects cannot return 404 for a file
// that exists. This runs only for the paths listed in /_routes.json.

const JAR_LABELS = "/simple-syrup-jar-labels.pdf";

function normalize(pathname) {
  let path = pathname || "/";
  try {
    path = decodeURIComponent(path);
  } catch {
    // Keep the raw pathname if it is not valid encoding.
  }
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path;
}

function isPrivate(pathname) {
  const path = normalize(pathname);
  const lower = path.toLowerCase();
  const base = lower.slice(lower.lastIndexOf("/") + 1);

  if (lower === "/output" || lower.startsWith("/output/")) return true;
  if (lower.endsWith(".md")) return true;
  if (lower.endsWith(".txt") && lower !== "/robots.txt") return true;
  if (lower.endsWith(".pdf") && lower !== JAR_LABELS) return true;
  if (lower === "/.gitignore") return true;
  if (/^(readme|notes)(\.[a-z0-9]+)?$/.test(base)) return true;
  if (/\.(sh|py|mjs|cjs)$/.test(lower)) return true;
  return false;
}

function notFound() {
  return new Response("Not found\n", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

export function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  if (!isPrivate(pathname)) return context.next();
  return notFound();
}
