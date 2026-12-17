const express = require("express");
const cors = require("cors");
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "notes.db");

let db;

// Save database to file
function saveDatabase() {
  const data = db.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

// Start database and server
async function startServer() {
  const SQL = await initSqlJs();

  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  saveDatabase();

  // GET all notes
  app.get("/api/notes", (req, res) => {
    try {
      const result = db.exec("SELECT * FROM notes ORDER BY id DESC");
      const notes = result.length
        ? result[0].values.map((row) => ({
            id: row[0],
            title: row[1],
            content: row[2],
            created_at: row[3],
            updated_at: row[4],
          }))
        : [];

      res.json(notes);
    } catch (error) {
      res.status(500).json({ message: "Failed to retrieve notes" });
    }
  });

  // POST create note
  app.post("/api/notes", (req, res) => {
    try {
      const { title, content } = req.body;

      if (!title?.trim() || !content?.trim()) {
        return res.status(400).json({
          message: "Title and content are required",
        });
      }

      db.run("INSERT INTO notes (title, content) VALUES (?, ?)", [
        title.trim(),
        content.trim(),
      ]);

      const result = db.exec("SELECT * FROM notes ORDER BY id DESC LIMIT 1");
      saveDatabase();

      res.status(201).json({
        id: result[0].values[0][0],
        title: result[0].values[0][1],
        content: result[0].values[0][2],
        created_at: result[0].values[0][3],
        updated_at: result[0].values[0][4],
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to create note" });
    }
  });

  // PUT update note
  app.put("/api/notes/:id", (req, res) => {
    try {
      const { title, content } = req.body;
      const id = Number(req.params.id);

      if (!title?.trim() || !content?.trim()) {
        return res.status(400).json({
          message: "Title and content are required",
        });
      }

      db.run(
        `UPDATE notes
         SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [title.trim(), content.trim(), id],
      );

      if (db.getRowsModified() === 0) {
        return res.status(404).json({ message: "Note not found" });
      }

      saveDatabase();

      const result = db.exec("SELECT * FROM notes WHERE id = " + id);
      const row = result[0].values[0];

      res.json({
        id: row[0],
        title: row[1],
        content: row[2],
        created_at: row[3],
        updated_at: row[4],
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to update note" });
    }
  });

  // DELETE note
  app.delete("/api/notes/:id", (req, res) => {
    try {
      const id = Number(req.params.id);

      db.run("DELETE FROM notes WHERE id = ?", [id]);

      if (db.getRowsModified() === 0) {
        return res.status(404).json({ message: "Note not found" });
      }

      saveDatabase();

      res.json({ message: "Note deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete note" });
    }
  });

  app.listen(PORT, () => {
    console.log(`SuDu Notes API running at http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
});
