const http = require("http");

const port = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("ok");
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "hello from sample-service again, what?",
      node: process.version,
      time: new Date().toISOString(),
    })
  );
});

server.listen(port, () => console.log(`listening on ${port}`));
