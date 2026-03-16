const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

async function test() {
  try {
    const dbPath = path.join(__dirname, 'src', 'database.sqlite');
    console.log('DB Path:', dbPath);
    const db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });
    
    console.log('Executing test query...');
    const rows = await db.all('SELECT * FROM vendors LIMIT 1');
    console.log('Result:', rows);
    
    console.log('Executing inquiries query...');
    const inqRows = await db.all('SELECT * FROM inquiries LIMIT 1');
    console.log('Inquiries Result:', inqRows);
    
    process.exit(0);
  } catch (err) {
    console.error('DIAGNOSTIC FAILED:', err);
    process.exit(1);
  }
}

test();
