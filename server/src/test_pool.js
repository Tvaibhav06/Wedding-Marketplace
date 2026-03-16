const pool = require('./db');

async function test() {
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
      WHERE i.user_id = $1
      ORDER BY i.created_at DESC`;

  console.log("--- Executing pool.query ---");
  try {
    const result = await pool.query(sql, [1]);
    console.log("Success! Rows:", result.rows.length);
  } catch (e) {
    console.error("Pool Query Failed!");
    console.error(e);
  }
}

test();
