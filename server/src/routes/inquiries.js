const express = require('express');
const pool = require('../db');
const router = express.Router();

// GET /inquiries/mine — list inquiries for the logged-in user (protected)
router.get('/mine', async (req, res, next) => {
  try {
    const userId = req.user.sub;
    const sql = `
      SELECT 
        i.id, 
        v.id AS "vendorId",
        'Pending' AS status,
        v.name AS vendorName, 
        c.name AS category, 
        SUBSTR(i.message, 1, 100) AS message, 
        i.event_date AS eventDate, 
        i.created_at AS sentOn, 
        (SELECT image_url FROM vendor_images vi WHERE vi.vendor_id = v.id AND vi.is_cover = 1 LIMIT 1) AS image 
      FROM inquiries i 
      JOIN vendors v ON i.vendor_id = v.id 
      JOIN categories c ON v.category_id = c.id 
      WHERE i.user_id = $1 
      ORDER BY i.created_at DESC
    `;
    const result = await pool.query(sql, [userId]);
    res.json({ data: result.rows });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { vendor_id, event_date, message } = req.body;
    const userId = req.user.sub;
    const sql = 'INSERT INTO inquiries (user_id, vendor_id, event_date, message) VALUES ($1, $2, $3, $4) RETURNING id';
    const result = await pool.query(sql, [userId, vendor_id, event_date, message]);
    res.status(201).json({ data: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
