

const http = require("http");
const fs = require("fs");
const path = require("path");

let sessions = [];

const server = http.createServer((req, res) => {
  if (req.url === "/" || req.url === "/dashboard") {
    const file = req.url === "/dashboard"
      ? "dashboard.html"
      : "index.html";

    const filePath = path.join(__dirname, file);

    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      return res.end("File not found: " + file);
    }

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    return res.end(fs.readFileSync(filePath));
  }

  if (req.url === "/api/test" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        sessions.push({
          email: String(data.email || ""),
          receivedAt: new Date().toLocaleString()
        });

        res.writeHead(200, {
          "Content-Type": "application/json"
        });

        res.end(JSON.stringify({success: true}));
      } catch {
        res.writeHead(400);
        res.end("Invalid data");
      }
    });

    return;
  }

  if (req.url === "/api/sessions") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    return res.end(JSON.stringify(sessions));
  }

  res.writeHead(404);
  res.end("Not found");
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Lab running on port " + PORT);
});
