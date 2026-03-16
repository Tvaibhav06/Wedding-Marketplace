const fs = require('fs');
const path = require('path');
const { getDb } = require('./src/db');

async function init() {
  try {
    const db = await getDb();
    
    // Read schema
    const schemaSql = fs.readFileSync(path.join(__dirname, 'src', 'db', 'schema.sql'), 'utf8');
    
    // Execute schema
    await db.rawDb().exec(schemaSql);
    
    console.log('✅ Schema generated successfully.');

    // Check if data already exists to prevent double seeding
    const res = await db.query('SELECT COUNT(*) as count FROM categories');
    if (res.rows[0].count === 0) {
      console.log('Seeding initial data...');
      const seedSql = fs.readFileSync(path.join(__dirname, 'src', 'db', 'seed.sql'), 'utf8');
      
      await db.rawDb().exec(seedSql);
      
      console.log('✅ Database seeded successfully.');
    } else {
      console.log('✅ Database already contains data. Skipping seed.');
    }

    console.log('🎉 SQLite initialization complete!');
    process.exit(0);

  } catch (err) {
    console.error('❌ Failed to initialize database:', err);
    process.exit(1);
  }
}

init();
