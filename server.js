import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Middleware
  app.use(cors());
  app.use(express.json());

  // API Endpoint: /api/info
  app.get("/api/info", (req, res) => {
    res.json({
      name: "Priyanshi Solanki",
      role: "Full-Stack Developer",
      email: "priyanshisolanki2296@gmail.com"
    });
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Endpoint: /api/contact
  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Contact form submission:`, { name, email, message });
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    // In a real app, you'd send an email here
    res.json({ success: true, message: "Message received!" });
  });

  // Vite middleware for development
  let vite;
  if (process.env.NODE_ENV !== "production") {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production: Serve static files from dist
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
  }

  // Serve index.html
  app.get("*", async (req, res) => {
    const url = req.originalUrl;
    try {
      let template;
      if (process.env.NODE_ENV !== "production") {
        template = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
      } else {
        template = fs.readFileSync(path.resolve(__dirname, "dist", "index.html"), "utf-8");
      }
      res.status(200).set({ "Content-Type": "text/html" }).end(template);
    } catch (e) {
      if (vite) vite.ssrFixStacktrace(e);
      res.status(500).end(e.message);
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
