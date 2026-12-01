

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const FILES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/script.js": ["script.js", "application/javascript; charset=utf-8"]
};

const history = [];          // last 100 messages
const clients = new Set();   // open SSE connections
let nextId = 1;

function broadcast(event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of clients) res.write(payload);
}
function sendOnline() { broadcast("online", { count: clients.size }); }

function clean(s, max) {
  return String(s || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  // ---- static files (only the three app files) ----
  if (req.method === "GET" && FILES[url.pathname]) {
    const [file, type] = FILES[url.pathname];
    fs.readFile(path.join(ROOT, file), (err, buf) => {
      if (err) { res.writeHead(404); return res.end("Not found"); }
      res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" });
      res.end(buf);
    });
    return;
  }

  // ---- live stream (Server-Sent Events) ----
  if (req.method === "GET" && url.pathname === "/chat/stream") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    });
    res.write(`event: history\ndata: ${JSON.stringify(history)}\n\n`);
    clients.add(res);
    sendOnline();
    const ping = setInterval(() => res.write(": ping\n\n"), 25000);
    req.on("close", () => { clearInterval(ping); clients.delete(res); sendOnline(); });
    return;
  }

  // ---- send a message ----
  if (req.method === "POST" && url.pathname === "/chat/send") {
    let body = "";
    req.on("data", c => { body += c; if (body.length > 4000) req.destroy(); });
    req.on("end", () => {
      let data;
      try { data = JSON.parse(body); } catch (_) { res.writeHead(400); return res.end(); }
      const name = clean(data.name, 24);
      const text = clean(data.text, 300);
      if (!name || !text) { res.writeHead(400); return res.end(); }
      const msg = { id: nextId++, name, text, at: Date.now() };
      history.push(msg);
      if (history.length > 100) history.shift();
      broadcast("message", msg);
      res.writeHead(204); res.end();
    });
    return;
  }

  res.writeHead(404); res.end("Not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`\n  Networking 2 Review is running\n`);
  console.log(`  This computer:   http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const ni of list || []) {
      if (ni.family === "IPv4" && !ni.internal) console.log(`  Same Wi-Fi:      http://${ni.address}:${PORT}`);
    }
  }
  console.log(`\n  Press Ctrl+C to stop.\n`);
});