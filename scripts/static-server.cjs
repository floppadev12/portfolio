const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const root = path.resolve(__dirname, "..", "dist");
const host = "127.0.0.1";
const port = Number(process.env.PORT || 5180);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

if (!fs.existsSync(path.join(root, "index.html"))) {
  console.error("Missing dist/index.html. Run npm run build once before npm run dev.");
  process.exit(1);
}

function sendFile(response, file) {
  fs.readFile(file, (error, data) => {
    if (error) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${host}:${port}`);
  const requested = decodeURIComponent(url.pathname);
  const cleanPath = requested === "/" ? "/index.html" : requested;
  const file = path.resolve(root, `.${cleanPath}`);

  if (!file.startsWith(root)) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  sendFile(response, fs.existsSync(file) && fs.statSync(file).isFile() ? file : path.join(root, "index.html"));
});

server.listen(port, host, () => {
  console.log(`Static React site: http://${host}:${port}`);
});
