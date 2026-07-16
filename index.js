const http = require("http"); // Import the built-in 'http' module to create an HTTP server

let Tasks = [
  { id: 1, name: "Install Node js", priority: "high", completed: false },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.statusCode = 200;
    res.end("Server is running meowww...");
  }

  if (req.method === "GET" && req.url === "/task") {
  res.statusCode = 200;
  res.end(JSON.stringify);
    }
});

    

server.listen(5000, "127.0.0.1", () => {
  console.log("Server is running on port 5000");
});
