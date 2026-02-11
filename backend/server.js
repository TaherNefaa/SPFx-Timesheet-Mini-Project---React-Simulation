// server.js
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

async function main() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'timesheet'
  });

  // GET all users
  app.get('/users', async (req, res) => {
    const [rows] = await connection.query('SELECT * FROM users');
    res.json(rows.map(r => ({ id: r.id, ...JSON.parse(r.data) })));
  });

  // GET one user
  app.get('/users/:id', async (req, res) => {
    const id = req.params.id;
    const [rows] = await connection.query('SELECT * FROM users WHERE id=?', [id]);
    if(rows.length === 0) return res.status(404).send('User not found');
    res.json({ id: rows[0].id, ...JSON.parse(rows[0].data) });
  });

  // POST add timeEntry
  app.post('/users/:id/entries', async (req, res) => {
    const id = req.params.id;
    const { date, hours } = req.body;
    const [rows] = await connection.query('SELECT data FROM users WHERE id=?', [id]);
    if(rows.length === 0) return res.status(404).send('User not found');

    const userData = JSON.parse(rows[0].data);
    userData.timeEntries.push({ date, hours });

    await connection.query('UPDATE users SET data=? WHERE id=?', [JSON.stringify(userData), id]);
    res.json({ success: true });
  });

  app.listen(5000, () => console.log('Server running on http://localhost:5000'));
}

main();
