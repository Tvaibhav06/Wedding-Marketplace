const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

async function test() {
  const db = await open({
    filename: path.join(__dirname, 'database.sqlite'),
    driver: sqlite3.Database
  });

  const sql = `SELECT
        i.id,
        v.name AS vendorName,
        c.name AS category,
        SUBSTR(i.message, 1, 100) AS message,
        i.event_date AS eventDate,
        i.created_at AS sentOn,
        (SELECT image_url FROM vendor_images vi WHERE vi.vendor_id = v.id AND vi.is_cover = true LIMIT 1) AS image
      FROM inquiries i
      JOIN vendors v ON i.vendor_id = v.id
      JOIN categories c ON v.category_id = c.id
      WHERE i.user_id = ?
      ORDER BY i.created_at DESC`;

  try {
    const rows = await db.all(sql, [1]);
    console.log("Success! Rows:", rows.length);
  } catch (e) {
    console.error("FAILED SQL:", sql);
    console.error("ERROR:", e);
  }
}

test();
