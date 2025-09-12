import mysql from 'mysql2';

function DatabaseConnection(){
// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       
  password: '',       
  database: 'Divya'
});

// Connect to MySQL
db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err.message);
    return;
  }
  console.log('Connected to MySQL database');
});

return db
}

export default DatabaseConnection;

