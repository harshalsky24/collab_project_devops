const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || "http://localhost:5000/api/submit";

// Serve static files from /public
app.use(express.static(path.join(__dirname, "public")));

// If you want to proxy requests server-side in Node (optional)
const fetch = require("node-fetch");

app.use(express.json());

app.post("/proxy/submit", async (req, res) => {
  // Proxy to backend service when running in Docker network
  // backend service name is 'backend' (as defined in docker-compose)
  try {
    const backendUrl =
      process.env.BACKEND_URL || "http://backend:5000/api/submit";
    const response = await fetch(backendUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Frontend server listening on port ${PORT}`);
});
