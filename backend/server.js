import { pathToFileURL } from "node:url";

import express from "express";
import pg from "pg";
import client from "prom-client";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Prometheus metrics
const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", register.contentType);
    res.end(await register.metrics());
  } catch (error) {
    res.status(500).end(error.message);
  }
});

const pool = new pg.Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "blogdb",
  user: process.env.DB_USER || "bloguser",
  password: process.env.DB_PASSWORD || "blogpass"
});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "healthy", database: "connected" });
  } catch (error) {
    res.status(503).json({
      status: "unhealthy",
      database: "disconnected"
    });
  }
});

app.get("/api/posts", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, content, author, category FROM posts ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch blog posts" });
  }
});

app.post("/api/posts", async (req, res) => {
  try {
    const { title, content, author, category } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        error: "Title and content are required"
      });
    }

    const result = await pool.query(
      "INSERT INTO posts (title, content, author, category) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, content, author || "Admin", category || "General"]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Unable to create blog post" });
  }
});

export default app;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Blog API running on port ${PORT}`);
  });
}
