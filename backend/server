const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_ROOT = path.resolve(__dirname, "..");
const MENU_FILE = path.join(__dirname, "data", "menu.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

/** Send a JSON response with no-store caching. */
function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

/** Read menu items from backend/data/menu.json. */
function loadMenuItems() {
  const raw = fs.readFileSync(MENU_FILE, "utf8");
  return JSON.parse(raw);
}

/** Serve allowed static frontend files safely without exposing backend or dotfiles. */
function serveStaticFile(reqPath, res) {
  const cleanPath = reqPath === "/" ? "/index.html" : reqPath;
  const relPath = cleanPath.replace(/^\/+/, "");

  if (
    relPath.startsWith(".") ||
    relPath.startsWith("backend") ||
    relPath.includes("..")
  ) {
    sendJson(res, 403, { success: false, message: "Forbidden" });
    return;
  }

  const filePath = path.resolve(FRONTEND_ROOT, relPath);
  if (!filePath.startsWith(FRONTEND_ROOT + path.sep)) {
    sendJson(res, 403, { success: false, message: "Forbidden" });
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext];
  if (!contentType) {
    sendJson(res, 404, { success: false, message: "Not found" });
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      sendJson(res, 404, { success: false, message: "File not found" });
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
}

/** Create the Tasty Bites HTTP server. */
function createAppServer() {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = reqUrl.pathname;

    if (req.method === "GET" && pathname === "/api/health") {
      sendJson(res, 200, {
        success: true,
        status: "OK",
        service: "Tasty Bites Backend API",
      });
      return;
    }

    if (req.method === "GET" && pathname === "/api/menu") {
      try {
        const items = loadMenuItems();
        sendJson(res, 200, {
          success: true,
          count: items.length,
          data: items,
        });
      } catch (err) {
        sendJson(res, 500, {
          success: false,
          message: "Failed to load menu data",
        });
      }
      return;
    }

    if (pathname.startsWith("/api/")) {
      sendJson(res, 404, {
        success: false,
        message: `API route not found: ${req.method} ${pathname}`,
      });
      return;
    }

    if (req.method !== "GET") {
      sendJson(res, 405, { success: false, message: "Method not allowed" });
      return;
    }

    serveStaticFile(pathname, res);
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, () => {
    console.log(`Tasty Bites server running at http://localhost:${PORT}`);
    console.log(`Menu API available at http://localhost:${PORT}/api/menu`);
  });
}

module.exports = { createAppServer, loadMenuItems };
