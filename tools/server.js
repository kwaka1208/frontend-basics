// 教材用のかんたんな Web サーバー
// このフォルダの中のファイルを http://localhost:8080 で見られるようにします。
// 追加のインストールは不要です（Node.js に最初から入っている機能だけを使っています）。

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 8080;
const ROOT = path.resolve(__dirname, "..");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".md": "text/plain; charset=utf-8",
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let filePath = path.join(ROOT, decodeURIComponent(url.pathname));

  // このフォルダの外は見せない
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  // フォルダが指定されたら、中の index.html を返す
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    if (!url.pathname.endsWith("/")) {
      res.writeHead(301, { Location: url.pathname + "/" }).end();
      return;
    }
    filePath = path.join(filePath, "index.html");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("ファイルが見つかりません: " + url.pathname);
      return;
    }
    const type = TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    // 書き換えた内容がすぐ反映されるように、ブラウザにキャッシュさせない
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log("");
  console.log("  教材サーバーを起動しました");
  console.log(`  http://localhost:${PORT}/ をブラウザで開いてください`);
  console.log("  止めるときは Ctrl + C を押します");
  console.log("");
});
