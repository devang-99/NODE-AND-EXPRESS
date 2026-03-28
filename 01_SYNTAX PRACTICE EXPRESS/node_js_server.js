const http = require("http");
const url = require("url");

const PORT = 3000;

// Create server
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // true → parse query params
  const pathname = parsedUrl.pathname;
  const method = req.method;

  res.setHeader("Content-Type", "text/plain");

  // ===== ROUTES =====

  // Home route
  if (pathname === "/" && method === "GET") {
    res.end("Welcome to Node.js Routing Example 🚀");
  }

  // About route
  else if (pathname === "/about" && method === "GET") {
    res.end("This is the About Page");
  }

  // POST route
  else if (pathname === "/submit" && method === "POST") {
    let body = "";
    req.on("data", chunk => { body += chunk.toString(); });
    req.on("end", () => {
      res.end(`Data received: ${body}`);
    });
  }

  // PUT route with parameter (/update/123)
  else if (pathname.startsWith("/update/") && method === "PUT") {
    const id = pathname.split("/")[2];
    res.end(`Updated item with id: ${id}`);
  }

  // DELETE route with parameter (/delete/123)
  else if (pathname.startsWith("/delete/") && method === "DELETE") {
    const id = pathname.split("/")[2];
    res.end(`Deleted item with id: ${id}`);
  }

  // Route parameter (/user/John)
  else if (pathname.startsWith("/user/") && method === "GET") {
    const name = pathname.split("/")[2];
    res.end(`Hello, ${name}`);
  }

  // Query parameters (/search?keyword=nodejs)
  else if (pathname === "/search" && method === "GET") {
    const keyword = parsedUrl.query.keyword;
    res.end(`You searched for: ${keyword}`);
  }

  // Users route (/users)
  else if (pathname === "/users" && method === "GET") {
    res.end("All users");
  }

  // User by ID (/users/123)
  else if (pathname.startsWith("/users/") && method === "GET") {
    const id = pathname.split("/")[2];
    res.end(`User with ID: ${id}`);
  }

  // 404
  else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
