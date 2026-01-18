const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true // Allow multiple SQL statements
};

// Create connection without specifying database (to create it if needed)
const connection = mysql.createConnection(dbConfig);

// Read the schema file
const schemaPath = path.join(__dirname, 'schema.sql');
const schemaSQL = fs.readFileSync(schemaPath, 'utf8');

console.log('🚀 Starting database setup...\n');

// Connect and execute schema
connection.connect((err) => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err.message);
    console.error('\n💡 Make sure:');
    console.error('   1. MySQL server is running');
    console.error('   2. .env file exists in backend/ directory');
    console.error('   3. DB_HOST, DB_USER, DB_PASSWORD are set correctly');
    process.exit(1);
  }

  console.log('✅ Connected to MySQL server');
  console.log('📝 Executing schema.sql...\n');

  connection.query(schemaSQL, (err, results) => {
    if (err) {
      console.error('❌ Error executing schema:', err.message);
      console.error('   Error code:', err.code);
      connection.end();
      process.exit(1);
    }

    console.log('✅ Database created/verified: employee_db');
    console.log('✅ Table created/verified: employee');
    console.log('✅ Sample data inserted (if needed)');
    console.log('\n🎉 Database setup completed successfully!');
    console.log('\nYou can now start the backend server with: npm start');
    
    connection.end();
    process.exit(0);
  });
});
