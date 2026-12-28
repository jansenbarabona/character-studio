import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const storeDir = path.join(__dirname, "data");
const storeFile = path.join(storeDir, "characters.json");
fs.mkdirSync(storeDir, { recursive: true });
app.use(cors());
app.use(express.json({ limit: "10mb" }));

function readCharacters() {
  try { return JSON.parse(fs.readFileSync(storeFile, "utf8")); }
  catch { return []; }
}
function writeCharacters(items) {
  fs.writeFileSync(storeFile, JSON.stringify(items, null, 2), "utf8");
}
app.get("/api/health", (_req, res) => res.json({ ok: true, app: "Pinoy Character Studio", version: "1.0.0" }));
app.get("/api/characters", (_req, res) => res.json(readCharacters()));
app.post("/api/characters", (req, res) => {
  const item = req.body;
  if (!item || !item.id || !item.name) return res.status(400).json({ error: "Character id and name are required." });
  const items = readCharacters();
  const index = items.findIndex(x => x.id === item.id);
  if (index >= 0) items[index] = item; else items.push(item);
  writeCharacters(items);
  res.json({ ok: true, character: item });
});
app.delete("/api/characters/:id", (req, res) => {
  const items = readCharacters().filter(x => x.id !== req.params.id);
  writeCharacters(items);
  res.json({ ok: true });
});

const dist = path.join(__dirname, "dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}
app.listen(PORT, () => console.log(`Pinoy Character Studio API: http://localhost:${PORT}`));