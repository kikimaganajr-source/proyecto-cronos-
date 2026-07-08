const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data.json');

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

/* ---------- almacén clave-valor simple, persistido en disco ---------- */
let store = {};
try {
  if (fs.existsSync(DB_FILE)) {
    store = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  }
} catch (e) {
  store = {};
}

let saveTimer = null;
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    fs.writeFile(DB_FILE, JSON.stringify(store), () => {});
  }, 200);
}

app.post('/api/kv/set', (req, res) => {
  const { key, value } = req.body || {};
  if (!key) return res.status(400).json({ error: 'key required' });
  store[key] = value;
  scheduleSave();
  res.json({ ok: true });
});

app.get('/api/kv/get', (req, res) => {
  const { key } = req.query;
  const value = Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
  res.json({ value });
});

app.get('/api/kv/list', (req, res) => {
  const prefix = req.query.prefix || '';
  const keys = Object.keys(store).filter((k) => k.startsWith(prefix));
  res.json({ keys });
});

app.listen(PORT, () => {
  console.log(`Proyecto Cronos escuchando en el puerto ${PORT}`);
});
