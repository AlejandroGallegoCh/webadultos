import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const app = express();
const db = new sqlite3.Database('./reminders.db');
const SECRET = 'supersecret';

app.use(cors());
app.use(express.json());

// Crear tablas si no existen
const createTables = () => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS reminders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    type TEXT,
    title TEXT,
    date TEXT,
    time TEXT,
    notes TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);
};
createTables();

// Registro
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Faltan datos' });
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: 'Error interno' });
    db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash], function(err) {
      if (err) return res.status(400).json({ error: 'Usuario ya existe' });
      res.json({ success: true });
    });
  });
});

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err || !user) return res.status(400).json({ error: 'Usuario o contraseña incorrectos' });
    bcrypt.compare(password, user.password, (err, result) => {
      if (!result) return res.status(400).json({ error: 'Usuario o contraseña incorrectos' });
      const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '1d' });
      res.json({ token });
    });
  });
});

// Middleware auth
function auth(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' });
  const token = authHeader.split(' ')[1];
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
}

// Obtener recordatorios
app.get('/api/reminders', auth, (req, res) => {
  db.all('SELECT * FROM reminders WHERE user_id = ?', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error al obtener recordatorios' });
    res.json(rows);
  });
});


// Agregar recordatorio
app.post('/api/reminders', auth, (req, res) => {
  const { type, title, date, time, notes } = req.body;
  db.run('INSERT INTO reminders (user_id, type, title, date, time, notes) VALUES (?, ?, ?, ?, ?, ?)',
    [req.user.id, type, title, date, time, notes],
    function(err) {
      if (err) return res.status(500).json({ error: 'Error al agregar recordatorio' });
      res.json({ id: this.lastID });
    }
  );
});

// Editar notas de recordatorio
app.put('/api/reminders/:id', auth, (req, res) => {
  const { notes } = req.body;
  const reminderId = req.params.id;
  db.run('UPDATE reminders SET notes = ? WHERE id = ? AND user_id = ?', [notes, reminderId, req.user.id], function(err) {
    if (err) return res.status(500).json({ error: 'Error al editar recordatorio' });
    if (this.changes === 0) return res.status(404).json({ error: 'Recordatorio no encontrado' });
    res.json({ success: true });
  });
});

// Iniciar servidor
const PORT = 4000;
app.listen(PORT, () => console.log('Backend escuchando en puerto', PORT));
