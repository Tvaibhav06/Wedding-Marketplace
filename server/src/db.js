const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

let dbInstance = null;

async function getDb() {
  if (dbInstance) return dbInstance;

  dbInstance = await open({
    filename: path.join(__dirname, 'database.sqlite'),
    driver: sqlite3.Database
  });

  // Small wrapper to match pg's API shape for our code: pool.query(...)
  const poolLike = {
    query: async (sql, params = []) => {
      // Convert Postgres $1, $2 to SQLite ? OR match by index if manual
      const sqliteSql = sql.replace(/\$\d+/g, '?');
      
      const isSelect = sqliteSql.trim() !== '' && sqliteSql.trim().toUpperCase().startsWith('SELECT');
      
      try {
        if (isSelect || sqliteSql.includes('RETURNING')) {
          // SQLite doesn't natively support RETURNING perfectly in all old versions via the driver easily for all statements, 
          // but we will do our best or just use get/all.
          let fetchSql = sqliteSql;
          let returningCols = null;
          
          if (fetchSql.includes('RETURNING')) {
             const parts = fetchSql.split(/RETURNING/i);
             fetchSql = parts[0];
             returningCols = parts[1].trim();
          }

          if (isSelect) {
            const rows = await dbInstance.all(fetchSql, params);
            return { rows };
          } else {
             // It's an INSERT/UPDATE with RETURNING
             const result = await dbInstance.run(fetchSql, params);
             if (returningCols) {
                // mock returning by fetching the last inserted row
                const row = await dbInstance.get(`SELECT ${returningCols} FROM ${fetchSql.match(/INTO\s+(\w+)/i)[1]} WHERE rowid = ?`, [result.lastID]);
                return { rows: [row] };
             }
             return { rows: [] };
          }
        } else {
          // INSERT / UPDATE / DELETE without RETURNING
          const result = await dbInstance.run(sqliteSql, params);
          return { rows: [], rowCount: result.changes, lastID: result.lastID };
        }
      } catch(e) {
        console.error("DB Error:", e);
        throw e;
      }
    }
  };

  return poolLike;
}

// Wrap it so `require('./db').query` works transparently once initialized
module.exports = {
  getDb,
  query: async (sql, params) => {
    const db = await getDb();
    return db.query(sql, params);
  }
};
