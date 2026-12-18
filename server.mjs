import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(projectRoot, "dist");
const host = process.env.PORTFOLIO_HOST || "127.0.0.1";
const port = Number(process.env.PORTFOLIO_PORT || 4173);
const startedAt = new Date().toISOString();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
};

function safePath(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const relative = decoded.replace(/^\/+/, "");
  const target = path.resolve(siteRoot, relative);
  const relation = path.relative(siteRoot, target);
  if (relation.startsWith("..") || path.isAbsolute(relation)) return null;
  return target;
}

function resolveFile(pathname) {
  const target = safePath(pathname);
  if (!target) return null;
  try {
    const stats = fs.statSync(target);
    if (stats.isDirectory()) {
      const index = path.join(target, "index.html");
      return fs.existsSync(index) ? { file: index, stats: fs.statSync(index) } : null;
    }
    return { file: target, stats };
  } catch {
    if (!path.extname(pathname)) {
      const fallback = path.join(siteRoot, "index.html");
      return fs.existsSync(fallback) ? { file: fallback, stats: fs.statSync(fallback) } : null;
    }
    return null;
  }
}

function cacheControl(file) {
  const relative = path.relative(siteRoot, file).replaceAll("\\", "/");
  if (relative === "index.html") return "no-cache, no-store, must-revalidate";
  if (relative.startsWith("assets/")) return "public, max-age=31536000, immutable";
  return "public, max-age=3600";
}

function sendFile(request, response, file, stats) {
  const etag = `W/"${stats.size}-${Math.floor(stats.mtimeMs)}"`;
  const headers = {
    "Accept-Ranges": "bytes",
    "Cache-Control": cacheControl(file),
    "Content-Type": mimeTypes[path.extname(file).toLowerCase()] || "application/octet-stream",
    "ETag": etag,
    "Last-Modified": stats.mtime.toUTCString(),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  };

  if (request.headers["if-none-match"] === etag) {
    response.writeHead(304, headers);
    response.end();
    return;
  }

  const range = request.headers.range;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      const start = match[1] ? Number(match[1]) : Math.max(0, stats.size - Number(match[2]));
      const end = match[1] && match[2] ? Math.min(Number(match[2]), stats.size - 1) : stats.size - 1;
      if (Number.isFinite(start) && Number.isFinite(end) && start <= end && start < stats.size) {
        response.writeHead(206, {
          ...headers,
          "Content-Range": `bytes ${start}-${end}/${stats.size}`,
          "Content-Length": end - start + 1,
        });
        if (request.method === "HEAD") response.end();
        else fs.createReadStream(file, { start, end }).pipe(response);
        return;
      }
      response.writeHead(416, { "Content-Range": `bytes */${stats.size}` });
      response.end();
      return;
    }
  }

  response.writeHead(200, { ...headers, "Content-Length": stats.size });
  if (request.method === "HEAD") response.end();
  else fs.createReadStream(file).pipe(response);
}

const server = http.createServer((request, response) => {
  if (!request.url || !["GET", "HEAD"].includes(request.method || "")) {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method Not Allowed");
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  if (url.pathname === "/health") {
    const body = JSON.stringify({
      ok: true,
      service: "heyufan-portfolio",
      mode: "production-static",
      startedAt,
      hostname: os.hostname(),
      uptimeSeconds: Math.round(process.uptime()),
    });
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Length": Buffer.byteLength(body),
    });
    response.end(body);
    return;
  }

  const resolved = resolveFile(url.pathname);
  if (!resolved) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not Found");
    return;
  }
  sendFile(request, response, resolved.file, resolved.stats);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`[${new Date().toISOString()}] Port ${port} is already in use.`);
    process.exitCode = 2;
  } else {
    console.error(`[${new Date().toISOString()}] Server error:`, error);
    process.exitCode = 1;
  }
});

server.listen(port, host, () => {
  if (!fs.existsSync(path.join(siteRoot, "index.html"))) {
    console.error("dist/index.html is missing. Run the build before starting the server.");
    process.exit(1);
  }
  console.log(`[${new Date().toISOString()}] Production portfolio running at http://${host}:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
