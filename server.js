const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3030;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

fs.mkdirSync(DATA_DIR, { recursive: true });

const VALID_BOARD = /^[a-z0-9-]{1,64}$/;

function boardFile(board) {
  return path.join(DATA_DIR, `${board}.json`);
}

function readData(board) {
  try {
    const file = boardFile(board);
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    // backward compat: homelab board falls back to legacy gantt.json
    if (board === 'homelab') {
      const legacy = path.join(DATA_DIR, 'gantt.json');
      if (fs.existsSync(legacy)) {
        return JSON.parse(fs.readFileSync(legacy, 'utf8'));
      }
    }
  } catch (e) {
    console.error('Error reading data file:', e.message);
  }
  return null;
}

function writeData(board, data) {
  fs.writeFileSync(boardFile(board), JSON.stringify(data, null, 2), 'utf8');
}

app.get('/api/data/:board', (req, res) => {
  const { board } = req.params;
  if (!VALID_BOARD.test(board)) return res.status(400).json({ ok: false, error: 'Invalid board' });
  const data = readData(board);
  res.json({ ok: true, data });
});

app.post('/api/data/:board', (req, res) => {
  try {
    const { board } = req.params;
    if (!VALID_BOARD.test(board)) return res.status(400).json({ ok: false, error: 'Invalid board' });
    const { phases, tasks } = req.body;
    if (!Array.isArray(phases) || !Array.isArray(tasks)) {
      return res.status(400).json({ ok: false, error: 'Invalid payload' });
    }
    writeData(board, { phases, tasks, savedAt: new Date().toISOString() });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()) });
});

app.listen(PORT, () => {
  console.log(`\n  Homelab Gantt running at http://localhost:${PORT}\n`);
});
