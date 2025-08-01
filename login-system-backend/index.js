// backend/index.js

const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection setup
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // your MySQL username
  password: '',       // your MySQL password (if any)
  database: 'login_system', 
  // your MySQL database name
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL Database');
  }
});

// Register Route
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  console.log("🟢 Received registration data:", req.body);

  const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.error('❌ Registration error:', err);
      return res.status(500).json('Error registering user');
    }
    return res.json('User Registered');
  });
});

// Start the server on port 8081
app.listen(8081, () => {
  console.log('🚀 Server is running at http://localhost:8081');
});
