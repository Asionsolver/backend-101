const express = require("express");
const PORT = 8000;
const app = express();

// Middleware
const simpleLogger = (req, res, next) => {
  const c = {
    reset: "\x1b[0m",
    gray: "\x1b[90m",
    blue: "\x1b[34m",
    green: "\x1b[32m",
  };

  console.log(
    `${c.gray}[${new Date().toISOString()}]${c.reset} ` +
      `${c.blue}${req.method.padEnd(7)}${c.reset} ` +
      `${c.green}${req.url}${c.reset}`,
  );
  next();
};

app.use(simpleLogger);
// Router
app.get("/", (req, res) => {
  res.json({
    message: "This is ROOT Route",
  });
});

app.get("/hello", (req, res) => {
  res.json({
    message: "Hello World",
  });
});

app.listen(PORT, () => {
  console.log("Server is listing on port 8000");
});
