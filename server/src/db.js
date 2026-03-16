const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

let poolInstance = null;

async function getDb() {
  if (poolInstance) return poolInstance;

  const rawDb = await open({
    filename: path.join(__dirname, 'database.sqlite'),
    driver: sqlite3.Database
  });

  const poolLike = {
    query: async (sql, params = []) => {
      // Improved $1, $2 -> ?, ? replacement
      let sqliteSql = sql;
      const placeholders = sql.match(/\$\d+/g) || [];
      const uniquePlaceholders = [...new Set(placeholders)].sort((a, b) => {
        return parseInt(b.slice(1)) - parseInt(a.slice(1));
      });
      
      uniquePlaceholders.forEach((placeholder) => {
        sqliteSql = sqliteSql.split(placeholder).join('?');
      });

      try {
        const upperSql = sqliteSql.trim().toUpperCase();
        const isSelect = upperSql.startsWith('SELECT');
        const hasReturning = upperSql.includes('RETURNING');

        if (hasReturning) {
          const parts = sqliteSql.split(/RETURNING/i);
          const baseSql = parts[0].trim();
          const returningCols = parts[1].trim() || '*';
          
          const result = await rawDb.run(baseSql, params);
          
          let tableName = '';
          const insertMatch = baseSql.match(/INTO\s+([^\s\(]+)/i);
          const updateMatch = baseSql.match(/UPDATE\s+([^\s\(]+)/i);
          if (insertMatch) tableName = insertMatch[1];
          else if (updateMatch) tableName = updateMatch[1];
          
          if (tableName) {
            const row = await rawDb.get(`SELECT ${returningCols} FROM ${tableName} WHERE rowid = ?`, [result.lastID]);
            return { rows: [row] };
          }
          return { rows: [] };
        }

        if (isSelect) {
          const rows = await rawDb.all(sqliteSql, params);
          return { rows };
        } else {
          const result = await rawDb.run(sqliteSql, params);
          return { rows: [], rowCount: result.changes, lastID: result.lastID };
        }
      } catch (e) {
        console.error('SQL ERROR:', e.message, '| SQL:', sqliteSql);
        throw e;
      }
    },
    rawDb: () => rawDb
  };

  poolInstance = poolLike;
  return poolLike;
}

module.exports = {
  getDb,
  query: async (sql, params) => {
    const db = await getDb();
    return db.query(sql, params);
  }
};
