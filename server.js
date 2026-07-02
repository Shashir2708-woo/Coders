// server.js
import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const app = express();
app.use(cors()); 
app.use(express.json()); 

let db; 

// 1. INITIALIZE THE DATABASE WITH SINGLE-LIKE TRACKING STRUCTURES
(async () => {
  db = await open({
    filename: './coders_database.sqlite', 
    driver: sqlite3.Database
  });

  // Create Posts Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT,
      language TEXT,
      code TEXT,
      caption TEXT,
      likes INTEGER DEFAULT 0
    );
  `);

  // Create Users Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      username TEXT PRIMARY KEY,
      email TEXT,
      password TEXT,
      bio TEXT,
      website TEXT
    );
  `);

  // Create Likes Registry Unique Constraints Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS likes_registry (
      username TEXT,
      post_id INTEGER,
      PRIMARY KEY (username, post_id)
    );
  `);

  console.log("🚀 SQL Database file synchronized with Single-Like constraints!");
})();

// 2. THE API ROUTES FOR POST FEED MANAGEMENT
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await db.all('SELECT * FROM posts ORDER BY id DESC');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/posts', async (req, res) => {
  const { username, language, code, caption } = req.body;
  try {
    const result = await db.run(
      'INSERT INTO posts (username, language, code, caption, likes) VALUES (?, ?, ?, ?, 0)',
      [username, language, code, caption]
    );
    const newPost = await db.get('SELECT * FROM posts WHERE id = ?', [result.lastID]);
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SMART LIKE/UNLIKE CONDITIONAL COMPILER ROUTE
app.post('/api/posts/:id/like', async (req, res) => {
  const { id } = req.params;
  const { username } = req.body; 
  const activeUser = username || 'anonymous_coder';

  try {
    // Check if identity pairing exists in registry
    const existingLike = await db.get(
      'SELECT * FROM likes_registry WHERE username = ? AND post_id = ?',
      [activeUser, id]
    );

    if (existingLike) {
      // User has already clicked it -> Delete record and decrement row
      await db.run('DELETE FROM likes_registry WHERE username = ? AND post_id = ?', [activeUser, id]);
      await db.run('UPDATE posts SET likes = MAX(0, likes - 1) WHERE id = ?', [id]);
    } else {
      // Clean slate click -> Log record and increment row
      await db.run('INSERT INTO likes_registry (username, post_id) VALUES (?, ?)', [activeUser, id]);
      await db.run('UPDATE posts SET likes = likes + 1 WHERE id = ?', [id]);
    }

    const updatedPost = await db.get('SELECT * FROM posts WHERE id = ?', [id]);
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. SECURE AUTHENTICATION MATRIX CONTROL
app.post('/api/auth/signup', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existingUser = await db.get('SELECT * FROM users WHERE username = ?', [username]);
    if (existingUser) {
      return res.status(400).json({ error: "Username is already taken!" });
    }

    const defaultBio = "Hello world, I am a software engineer!";
    await db.run(
      'INSERT INTO users (username, email, password, bio, website) VALUES (?, ?, ?, ?, ?)',
      [username, email, password, defaultBio, ""]
    );

    const newUser = await db.get('SELECT * FROM users WHERE username = ?', [username]);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const userMatch = await db.get('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);
    if (!userMatch) {
      return res.status(401).json({ error: "Invalid login credentials!" });
    }
    res.json(userMatch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('🔥 SQL Backend Server gateway running at http://localhost:5000'));