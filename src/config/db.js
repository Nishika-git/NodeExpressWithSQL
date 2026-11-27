const mysql = require('mysql2');

const db = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'New@123',
  database: 'student_db'
}); 

module.exports= db;
