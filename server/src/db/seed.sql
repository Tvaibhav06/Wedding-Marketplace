-- Seed data: 4 categories, 8 vendors, 24 images (matching frontend vendors.ts)

-- Categories
INSERT INTO categories (id, name) VALUES
  (1, 'Photography'),
  (2, 'Venues'),
  (3, 'Decor'),
  (4, 'Catering')
ON CONFLICT (name) DO NOTHING;

/*
--- ORIGINAL POSTGRES CODE ---
-- Reset vendor sequence
SELECT setval('vendors_id_seq', 1, false);
------------------------------
*/

-- Removed setval since it's Postgres specific

-- Vendors
INSERT INTO vendors (name, category_id, location, price_range, description, contact_email) VALUES
  -- Photography (category_id = 1)
  ('Lens & Love Studio', 1, 'Jaipur', '₹80K–₹1.5L',
   'Lens & Love Studio is a boutique wedding photography studio based in the Pink City of Jaipur. With over 8 years of experience capturing love stories across Rajasthan, we bring an artistic, documentary-style approach to wedding photography. Our team of dedicated photographers ensures that every fleeting moment — from the emotional baraat to the sacred saat pheras — is preserved forever with warmth and authenticity.',
   'studio@lensandlove.in'),

  ('Celestial Frames', 1, 'Bangalore', '₹60K–₹1.2L',
   'Celestial Frames is Bangalore''s leading wedding photography studio, known for our cinematic storytelling and timeless imagery. We blend traditional and contemporary styles to create photographs that feel both authentic and artistically stunning. Our expert team has covered over 300 weddings across South India.',
   'hello@celestialframes.co'),

  -- Venues (category_id = 2)
  ('The Grand Mandap', 2, 'Mumbai', '₹2L–₹5L',
   'The Grand Mandap is Mumbai''s premier wedding venue, offering an opulent setting for your most cherished celebration. Nestled in the heart of the city, our stunning halls accommodate intimate gatherings of 50 to lavish celebrations of 2,000 guests. From our ornate ballrooms to our lush garden terrace, every space is designed to transform your vision into an unforgettable reality.',
   'bookings@grandmandap.com'),

  ('Majestic Banquets', 2, 'Delhi', '₹3L–₹8L',
   'Majestic Banquets is Delhi NCR''s most prestigious wedding destination. Our sprawling 5-acre property features multiple event spaces, including a stunning grand ballroom, an open-air amphitheater, and beautifully landscaped gardens. We offer comprehensive wedding packages with world-class hospitality.',
   'events@majesticbanquets.com'),

  -- Decor (category_id = 3)
  ('Bloom & Blossom Decor', 3, 'Delhi', '₹1L–₹3L',
   'Bloom & Blossom Decor is Delhi''s most sought-after wedding decoration studio. Our team of passionate designers crafts breathtaking floral arrangements and immersive decor themes that reflect your unique love story. From traditional marigold mandaps to contemporary minimalist setups, we bring your dream wedding aesthetic to life with meticulous attention to detail.',
   'hello@bloomandblossom.in'),

  ('Petal Palace Decor', 3, 'Mumbai', '₹80K–₹2L',
   'Petal Palace Decor transforms wedding spaces into breathtaking floral wonderlands. Based in Mumbai, our expert designers have a passion for creating lush, romantic environments that perfectly match each couple''s vision. We source only the finest seasonal blooms and create arrangements that are as unique as your love story.',
   'design@petalpalace.in'),

  -- Catering (category_id = 4)
  ('Royal Feast Catering', 4, 'Jaipur', '₹800–₹1500/plate',
   'Royal Feast Catering brings the authentic flavors of Rajasthan to your wedding celebration. Our master chefs specialize in traditional Indian cuisine — from elaborate Dal Baati Churma to modern fusion appetizers. We handle everything from intimate mehendi gatherings to grand wedding banquets, ensuring your guests enjoy a royal dining experience.',
   'orders@royalfeast.in'),

  ('Spice Route Catering', 4, 'Bangalore', '₹600–₹1200/plate',
   'Spice Route Catering celebrates the rich culinary heritage of India, bringing authentic regional flavors to your wedding celebration. From South Indian breakfast spreads to North Indian dinner feasts, our talented chefs craft memorable dining experiences. We pride ourselves on fresh ingredients, hygienic preparation, and impeccable service.',
   'bookings@spiceroute.co.in');

/*
--- ORIGINAL POSTGRES CODE ---
-- Vendor images (3 per vendor: 1 cover + 2 gallery)
-- Vendor 1: Lens & Love Studio
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (1, 'https://images.unsplash.com/photo-1669789743645-cf4fc312c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', true),
  (1, 'https://images.unsplash.com/photo-1627364155535-9ed50e63aece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', false),
  (1, 'https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', false);
------------------------------
*/

-- Vendor images (3 per vendor: 1 cover + 2 gallery)
-- Vendor 1: Lens & Love Studio
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (1, 'https://images.unsplash.com/photo-1669789743645-cf4fc312c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (1, 'https://images.unsplash.com/photo-1627364155535-9ed50e63aece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (1, 'https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 2: Celestial Frames
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (2, 'https://images.unsplash.com/photo-1627364155535-9ed50e63aece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (2, 'https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (2, 'https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 3: The Grand Mandap
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (3, 'https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (3, 'https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (3, 'https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 4: Majestic Banquets
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (4, 'https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (4, 'https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (4, 'https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 5: Bloom & Blossom Decor
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (5, 'https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (5, 'https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (5, 'https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 6: Petal Palace Decor
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (6, 'https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (6, 'https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (6, 'https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 7: Royal Feast Catering
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (7, 'https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (7, 'https://images.unsplash.com/photo-1669789743645-cf4fc312c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (7, 'https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Vendor 8: Spice Route Catering
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (8, 'https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1),
  (8, 'https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0),
  (8, 'https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600', 0);

-- Extend existing vendors to cover all locations for all categories
INSERT INTO vendors (id, name, category_id, location, price_range, description, contact_email) VALUES
  -- Missing Photography locations (category_id = 1)
  (9, 'Mumbai Snapshots', 1, 'Mumbai', '?50K�?1L',
   'Capturing the fast-paced essence and cinematic grandeur of Mumbai weddings.',
   'contact@mumbaisnap.in'),
  (10, 'Delhi Clicks', 1, 'Delhi', '?70K�?1.5L',
   'Specialists in vibrant, grand Delhi wedding photography with a modern editorial twist.',
   'hello@delhiclicks.in'),

  -- Missing Venues locations (category_id = 2)
  (11, 'The Royal Courtyard', 2, 'Jaipur', '?5L�?10L',
   'A stunning heritage property offering regal Rajasthani hospitality and architecture.',
   'booking@royalcourtyard.in'),
  (12, 'Botanica Lawns', 2, 'Bangalore', '?2L�?5L',
   'Lush, expansive greenery perfect for intimate to large open-air Bangalore weddings.',
   'events@botanicalawns.in'),
  
  -- Missing Decor locations (category_id = 3)
  (13, 'Rajputana Decorators', 3, 'Jaipur', '?1.5L�?4L',
   'Creating authentic, royal-themed wedding setups using traditional techniques.',
   'decor@rajputana.in'),
  (14, 'Silicon Valley Blooms', 3, 'Bangalore', '?80K�?2.5L',
   'Modern, elegant, and eco-friendly floral decorations for contemporary celebrations.',
   'hello@svblooms.in'),

  -- Missing Catering locations (category_id = 4)
  (15, 'Coastal Bites Catering', 4, 'Mumbai', '?1000�?2000/plate',
   'Premium catering bringing everything from Maharashtrian street food to global cuisine.',
   'taste@coastalbites.in'),
  (16, 'Capital Feasts', 4, 'Delhi', '?800�?1800/plate',
   'Famous for authentic Mughlai dishes, rich curries, and traditional Delhi chaat counters.',
   'cater@capitalfeasts.in');

-- Vendor images for vendors 9 to 16
-- Vendor 9: Mumbai Snapshots
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (9, 'https://images.unsplash.com/photo-1549416878-b9ca95e7266b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 10: Delhi Clicks
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (10, 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 11: The Royal Courtyard
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (11, 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 12: Botanica Lawns
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (12, 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 13: Rajputana Decorators
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (13, 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 14: Silicon Valley Blooms
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (14, 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 15: Coastal Bites Catering
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (15, 'https://images.unsplash.com/photo-1555244162-803834f70033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);

-- Vendor 16: Capital Feasts
INSERT INTO vendor_images (vendor_id, image_url, is_cover) VALUES
  (16, 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800', 1);


