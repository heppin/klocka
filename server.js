const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Initiera SQLite databas
const db = new sqlite3.Database('./quiz_results.db', (err) => {
  if (err) {
    console.error('Fel vid databasanslutning:', err);
  } else {
    console.log('✅ Ansluten till SQLite databas');
  }
});

// Skapa tabell om den inte redan finns
db.run(`
  CREATE TABLE IF NOT EXISTS quiz_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    time_seconds INTEGER NOT NULL,
    percentage REAL NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) {
    console.error('Fel vid tabellskapande:', err);
  } else {
    console.log('✅ Databastabellen är redo');
  }
});

// API endpoint för att spara quizresultat
app.post('/api/save-result', (req, res) => {
  const { name, score, totalQuestions, timeSeconds } = req.body;

  // Validering
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Namn är obligatoriskt' });
  }
  if (typeof score !== 'number' || typeof totalQuestions !== 'number') {
    return res.status(400).json({ error: 'Ogiltiga poängdata' });
  }

  const percentage = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;

  db.run(
    `INSERT INTO quiz_results (name, score, total_questions, time_seconds, percentage)
     VALUES (?, ?, ?, ?, ?)`,
    [name.trim(), score, totalQuestions, timeSeconds, percentage],
    function(err) {
      if (err) {
        console.error('Fel vid databasinsertion:', err);
        return res.status(500).json({ error: 'Kunde inte spara resultatet' });
      }
      res.json({ 
        success: true, 
        message: 'Resultat sparat!',
        id: this.lastID 
      });
    }
  );
});

// API endpoint för att hämta alla resultatet
app.get('/api/results', (req, res) => {
  db.all(
    `SELECT * FROM quiz_results ORDER BY timestamp DESC`,
    [],
    (err, rows) => {
      if (err) {
        console.error('Fel vid datahämtning:', err);
        return res.status(500).json({ error: 'Kunde inte hämta resultaten' });
      }
      res.json(rows);
    }
  );
});

// API endpoint för topplista (bästa resultat)
app.get('/api/leaderboard', (req, res) => {
  db.all(
    `SELECT * FROM quiz_results 
     ORDER BY percentage DESC, time_seconds ASC 
     LIMIT 10`,
    [],
    (err, rows) => {
      if (err) {
        console.error('Fel vid datahämtning:', err);
        return res.status(500).json({ error: 'Kunde inte hämta topplistan' });
      }
      res.json(rows);
    }
  );
});

// Starta servern
app.listen(PORT, () => {
  console.log(`🚀 Server körs på http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   POST /api/save-result - Spara quizresultat`);
  console.log(`   GET  /api/results - Hämta alla resultat`);
  console.log(`   GET  /api/leaderboard - Hämta topplista`);
});

// Hantera process avslutning
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Fel vid databasavslutning:', err);
    } else {
      console.log('✅ Databaskoppling stängd');
    }
    process.exit(0);
  });
});
