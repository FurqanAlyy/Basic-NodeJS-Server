const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const filePath = path.join(__dirname, "data.txt");

const server = http.createServer((req, res) => {

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/html",
    });

    res.end(`
      <h1>Basic HTTP Server</h1>
      <p>Available Routes:</p>

      <ul>
        <li>/read</li>
        <li>/write</li>
        <li>/about</li>
      </ul>
    `);
  }

  else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        name: "Basic HTTP Server",
        technology: "Node.js",
        module: "http"
      })
    );
  }

  else if (req.url === "/write" && req.method === "GET") {
    const text = `Hello from Node.js!
Time: ${new Date().toLocaleString()}

`;

    fs.appendFile(filePath, text, (err) => {
      if (err) {
        res.writeHead(500);
        return res.end("Error writing file.");
      }

      res.writeHead(200);
      res.end("Data written successfully.");
    });
  }

  else if (req.url === "/read" && req.method === "GET") {
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end("Error reading file.");
      }

      res.writeHead(200, {
        "Content-Type": "text/plain",
      });

      res.end(data);
    });
  }

  else {
    res.writeHead(404);
    res.end("404 Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running on Port ${PORT}`);
});