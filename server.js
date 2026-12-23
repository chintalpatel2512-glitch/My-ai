
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.get("/api/status", (req, res) => {
  res.json({
    name: "C.P. AI",
    status: "Online",
    version: "1.0"
  });
});

app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({
      error: "Please enter a message"
    });
  }

  res.json({
    reply: "Welcome to C.P. AI! Your backend is connected. AI model will be added next."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("C.P. AI Server Started");
});

