import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 4173;

app.use(express.static(path.join(__dirname, "dist")));

app.get("/api/deals", (_req, res) => {
  res.json({
    headline: "Father's Day deals",
    message: "Save on gifts for Dad",
    region: "India"
  });
});

app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, () => {
  console.log(`Amazon clone server running at http://localhost:${port}`);
});
