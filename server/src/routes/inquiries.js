const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../db');

const router = express.Router();

// POST /inquiries — create a new inquiry (protected)
router.post(
  '/',
  [
    body('vendor_id').isInt({ min: 1 }).withMessage('Valid vendor_id is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    body('event_date').optional({ nullable: true }).isDate().withMessage('event_date must be a valid date'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { vendor_id, event_date, message } = req.body;
      const user_id = req.user.sub;

      // Verify vendor exists
      const vendorCheck = await pool.query('SELECT id FROM vendors WHERE id = $1', [vendor_id]);
      if (vendorCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Vendor not found' });
      }

      const result = await pool.query(
        'INSERT INTO inquiries (user_id, vendor_id, event_date, message) VALUES ($1, $2, $3, $4) RETURNING id, vendor_id, created_at',
        [user_id, vendor_id, event_date || null, message]
      );

      res.status(201).json({ data: result.rows[0] });
    } catch (err) {
      next(err);
    }
  }
);

// GET /inquiries/mine — list inquiries for the logged-in user (protected)
router.get('/mine', async (req, res, next) => {
  try {
    const user_id = req.user.sub;

    const result = await pool.query(
      `SELECT
        i.id,
        v.name AS vendor_name,
        c.name AS vendor_category,
        SUBSTRING(i.message FROM 1 FOR 100) AS message_snippet,
        i.event_date,
        i.created_at,
        (SELECT image_url FROM vendor_images vi WHERE vi.vendor_id = v.id AND vi.is_cover = true LIMIT 1) AS vendor_image
      FROM inquiries i
      JOIN vendors v ON i.vendor_id = v.id
      JOIN categories c ON v.category_id = c.id
      WHERE i.user_id = $1
      ORDER BY i.created_at DESC`,
      [user_id]
    );

    res.json({ data: result.rows });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
