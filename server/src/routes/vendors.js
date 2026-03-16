const express = require('express');
const pool = require('../db');

const router = express.Router();

const budgetRanges = {
  under50k: [0, 50000],
  '50k-1l': [50000, 100000],
  '1l-2l': [100000, 200000],
  above2l: [200000, Infinity],
};

function parsePriceRangeToBounds(priceRange) {
  if (!priceRange || typeof priceRange !== 'string') return null;

  const normalized = priceRange.toLowerCase();
  const matches = [...normalized.matchAll(/(\d+(?:\.\d+)?)\s*([kl]?)/g)];
  if (matches.length === 0) return null;

  const toNumber = (value, unit) => {
    const n = Number(value);
    if (Number.isNaN(n)) return null;
    if (unit === 'k') return n * 1000;
    if (unit === 'l') return n * 100000;
    return n;
  };

  const values = matches
    .map((m) => toNumber(m[1], m[2]))
    .filter((n) => typeof n === 'number' && Number.isFinite(n));

  if (values.length === 0) return null;

  if (values.length === 1) {
    return [values[0], values[0]];
  }

  return [Math.min(values[0], values[1]), Math.max(values[0], values[1])];
}

function matchesBudgetKey(priceRange, budgetKey) {
  const target = budgetRanges[budgetKey];
  if (!target) return true;

  const bounds = parsePriceRangeToBounds(priceRange);
  if (!bounds) return false;

  const [vendorMin, vendorMax] = bounds;
  const [targetMin, targetMax] = target;
  return vendorMax >= targetMin && vendorMin <= targetMax;
}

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

    let rows = result.rows;

    if (priceRange && priceRange !== 'any') {
      rows = rows.filter((row) => matchesBudgetKey(row.price_range, priceRange));
    }

    if (limit) {
      const parsedLimit = Number(limit);
      if (!Number.isNaN(parsedLimit) && parsedLimit > 0) {
        rows = rows.slice(0, parsedLimit);
      }
    }

    res.json({ data: rows });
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
