const express = require("express");
const cors = require("cors");
const os = require('os');

const app = express();
const PORT = 4000;

// Middleware
app.use(express.json());
app.use(cors({ origin: ["http://localhost:5173","http://localhost:5174","http://localhost:3000","http://65.0.20.219:3000","http://65.0.20.219"],credentials: true }));

// GET API
app.get("/", (req, res) => {
  res.send(`Hello Express! Server running on ${os.hostname()}`);
});

// GET API
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Alice" }
  ]);
});

// POST API
app.post("/users", (req, res) => {
  console.log(req.body);

  res.json({
    message: "User created",
    data: req.body
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});