import bcrypt from 'bcryptjs';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import jwt from 'jsonwebtoken';

type Bindings = {
	DB: D1Database;
	JWT_SECRET: string;
	JWT_EXPIRES_IN?: string;
	FRONTEND_URL?: string;
};

type Variables = {
	user: {
		sub: number | string;
		name?: string;
		email?: string;
	};
};

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>();

const budgetRanges: Record<string, [number, number]> = {
	under50k: [0, 50000],
	'50k-1l': [50000, 100000],
	'1l-2l': [100000, 200000],
	above2l: [200000, Number.POSITIVE_INFINITY],
};

function jsonError(c: any, status: number, error: string) {
	return c.json({ error }, status);
}

function parsePriceRangeToBounds(priceRange: string | null | undefined) {
	if (!priceRange || typeof priceRange !== 'string') return null;

	const normalized = priceRange.toLowerCase();
	const matches = [...normalized.matchAll(/(\d+(?:\.\d+)?)\s*([kl]?)/g)];
	if (matches.length === 0) return null;

	const toNumber = (value: string, unit: string) => {
		const n = Number(value);
		if (Number.isNaN(n)) return null;
		if (unit === 'k') return n * 1000;
		if (unit === 'l') return n * 100000;
		return n;
	};

	const values = matches
		.map((m) => toNumber(m[1], m[2]))
		.filter((n): n is number => typeof n === 'number' && Number.isFinite(n));

	if (values.length === 0) return null;
	if (values.length === 1) return [values[0], values[0]];

	return [Math.min(values[0], values[1]), Math.max(values[0], values[1])];
}

function matchesBudgetKey(priceRange: string | null | undefined, budgetKey: string) {
	const target = budgetRanges[budgetKey];
	if (!target) return true;

	const bounds = parsePriceRangeToBounds(priceRange);
	if (!bounds) return false;

	const [vendorMin, vendorMax] = bounds;
	const [targetMin, targetMax] = target;
	return vendorMax >= targetMin && vendorMin <= targetMax;
}

app.use('/*', async (c, next) => {
	const origin = c.req.header('Origin');
	const allowedOrigin = c.env.FRONTEND_URL || '*';

	return cors({
		origin: origin && allowedOrigin !== '*' ? allowedOrigin : '*',
		allowMethods: ['GET', 'POST', 'OPTIONS'],
		allowHeaders: ['Content-Type', 'Authorization'],
	})(c, next);
});

app.get('/', (c) => c.text('Wedding backend running on Cloudflare Workers'));
app.get('/health', (c) => c.json({ status: 'ok' }));

app.post('/auth/signup', async (c) => {
	const body = await c.req.json().catch(() => null);
	const name = body?.name?.toString().trim();
	const email = body?.email?.toString().trim().toLowerCase();
	const password = body?.password?.toString();

	if (!name) return jsonError(c, 400, 'Name is required');
	if (!email || !/^\S+@\S+\.\S+$/.test(email)) return jsonError(c, 400, 'Valid email is required');
	if (!password || password.length < 8) return jsonError(c, 400, 'Password must be at least 8 characters');

	const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
	if (existing) return jsonError(c, 409, 'Email is already registered');

	const passwordHash = await bcrypt.hash(password, 12);
	const insert = await c.env.DB.prepare(
		'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)'
	).bind(name, email, passwordHash).run();

	const userId = insert.meta.last_row_id;
	const user = await c.env.DB.prepare('SELECT id, name, email FROM users WHERE id = ?').bind(userId).first();
	if (!user) return jsonError(c, 500, 'Failed to create user');

	const secret = c.env.JWT_SECRET;
	if (!secret) return jsonError(c, 500, 'JWT secret is not configured');

	const token = jwt.sign(
		{ sub: user.id, name: user.name, email: user.email },
		secret,
		{ expiresIn: c.env.JWT_EXPIRES_IN || '7d' }
	);

	return c.json({ data: { token, user: { id: user.id, name: user.name, email: user.email } } }, 201);
});

app.post('/auth/login', async (c) => {
	const body = await c.req.json().catch(() => null);
	const email = body?.email?.toString().trim().toLowerCase();
	const password = body?.password?.toString();

	if (!email || !/^\S+@\S+\.\S+$/.test(email)) return jsonError(c, 400, 'Valid email is required');
	if (!password) return jsonError(c, 400, 'Password is required');

	const user = await c.env.DB.prepare(
		'SELECT id, name, email, password_hash FROM users WHERE email = ?'
	).bind(email).first<{ id: number; name: string; email: string; password_hash: string }>();

	if (!user) return jsonError(c, 401, 'Invalid email or password');

	const valid = await bcrypt.compare(password, user.password_hash);
	if (!valid) return jsonError(c, 401, 'Invalid email or password');

	const secret = c.env.JWT_SECRET;
	if (!secret) return jsonError(c, 500, 'JWT secret is not configured');

	const token = jwt.sign(
		{ sub: user.id, name: user.name, email: user.email },
		secret,
		{ expiresIn: c.env.JWT_EXPIRES_IN || '7d' }
	);

	return c.json({ data: { token, user: { id: user.id, name: user.name, email: user.email } } });
});

app.get('/vendors', async (c) => {
	const category = c.req.query('category');
	const location = c.req.query('location');
	const priceRange = c.req.query('priceRange');
	const limit = c.req.query('limit');

	const conditions: string[] = [];
	const params: unknown[] = [];

	if (category) {
		conditions.push('c.name = ?');
		params.push(category);
	}

	if (location) {
		conditions.push('v.location = ?');
		params.push(location);
	}

	const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
	const sql = `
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

	const result = await c.env.DB.prepare(sql).bind(...params).all();
	let rows = (result.results || []) as Array<Record<string, any>>;

	if (priceRange && priceRange !== 'any') {
		rows = rows.filter((row) => matchesBudgetKey(row.price_range as string | undefined, priceRange));
	}

	if (limit) {
		const parsedLimit = Number(limit);
		if (!Number.isNaN(parsedLimit) && parsedLimit > 0) {
			rows = rows.slice(0, parsedLimit);
		}
	}

	return c.json({ data: rows });
});

app.get('/vendors/:id', async (c) => {
	const id = Number(c.req.param('id'));
	if (Number.isNaN(id)) return jsonError(c, 400, 'Invalid vendor id');

	const vendor = await c.env.DB.prepare(
		`SELECT v.id, v.name, c.name AS category, v.location, v.price_range, v.description, v.contact_email
		 FROM vendors v
		 JOIN categories c ON v.category_id = c.id
		 WHERE v.id = ?`
	).bind(id).first<Record<string, any>>();

	if (!vendor) return jsonError(c, 404, 'Vendor not found');

	const images = await c.env.DB.prepare(
		'SELECT image_url AS url, is_cover FROM vendor_images WHERE vendor_id = ? ORDER BY is_cover DESC, id'
	).bind(id).all();

	vendor.images = images.results || [];
	return c.json({ data: vendor });
});

app.use('/inquiries/*', async (c, next) => {
	const token = c.req.header('Authorization')?.split(' ')[1];
	if (!token) return jsonError(c, 401, 'No token provided');

	const secret = c.env.JWT_SECRET;
	if (!secret) return jsonError(c, 500, 'JWT secret is not configured');

	try {
		const decoded = jwt.verify(token, secret) as Variables['user'];
		c.set('user', decoded);
		await next();
	} catch {
		return jsonError(c, 401, 'Invalid or expired token');
	}
});

app.get('/inquiries/mine', async (c) => {
	const user = c.get('user');
	const userId = Number(user.sub);
	if (Number.isNaN(userId)) return jsonError(c, 401, 'Invalid user token');

	const result = await c.env.DB.prepare(
		`SELECT
			i.id,
			v.id AS vendorId,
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
		 WHERE i.user_id = ?
		 ORDER BY i.created_at DESC`
	).bind(userId).all();

	return c.json({ data: result.results || [] });
});

app.post('/inquiries', async (c) => {
	const user = c.get('user');
	const userId = Number(user.sub);
	if (Number.isNaN(userId)) return jsonError(c, 401, 'Invalid user token');

	const body = await c.req.json().catch(() => null);
	const vendorId = Number(body?.vendor_id);
	const eventDate = body?.event_date?.toString() || null;
	const message = body?.message?.toString()?.trim();

	if (Number.isNaN(vendorId)) return jsonError(c, 400, 'vendor_id is required');
	if (!message) return jsonError(c, 400, 'message is required');

	const result = await c.env.DB.prepare(
		'INSERT INTO inquiries (user_id, vendor_id, event_date, message) VALUES (?, ?, ?, ?)'
	).bind(userId, vendorId, eventDate, message).run();

	return c.json({ data: { id: result.meta.last_row_id } }, 201);
});

app.onError((err, c) => {
	console.error(err);
	return c.json({ error: 'Internal server error' }, 500);
});

export default app;
