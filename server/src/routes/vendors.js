const express = require('express');
const pool = require('../db');

const router = express.Router();

// GET /vendors — public, with optional filters
router.get('/', async (req, res, next) => {
  try {
    const { category, location, priceRange, limit } = req.query;
    const conditions = [];
    const params = [];

    if (category) {
      params.push(category);
      conditions.push(`c.name = $${params.length}`);
    }
    if (location) {
      params.push(location);
      conditions.push(`v.location = $${params.length}`);
    }
    if (priceRange) {
      params.push(priceRange);
      conditions.push(`v.price_range = $${params.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    let query = `
      SELECT
        v.id,
        v.name,
        c.name AS category,
        v.location,
        v.price_range,
        v.description,
        v.contact_email,
        (SELECT image_url FROM vendor_images vi WHERE vi.vendor_id = v.id AND vi.is_cover = 1 LIMIT 1) AS cover_image
      FROM vendors v
      JOIN categories c ON v.category_id = c.id
      ${whereClause}
      ORDER BY v.id
    `;

    const result = await pool.query(query, params);
    res.json({ data: result.rows });
  } catch (err) {
    next(err);
  }
});

// GET /vendors/:id — public, includes all images
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const vendorResult = await pool.query(
      `SELECT v.id, v.name, c.name AS category, v.location, v.price_range, v.description, v.contact_email
       FROM vendors v
       JOIN categories c ON v.category_id = c.id
       WHERE v.id = $1`,
      [id]
    );

    if (vendorResult.rows.length === 0) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    const vendor = vendorResult.rows[0];

    const imagesResult = await pool.query(
      `SELECT image_url AS url, is_cover FROM vendor_images WHERE vendor_id = $1 ORDER BY is_cover DESC, id`,
      [id]
    );

    vendor.images = imagesResult.rows;

    res.json({ data: vendor });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
