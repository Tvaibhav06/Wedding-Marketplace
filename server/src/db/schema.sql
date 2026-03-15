-- categories
CREATE TABLE IF NOT EXISTS categories (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- users
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- vendors
CREATE TABLE IF NOT EXISTS vendors (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(200) NOT NULL,
  category_id   INT          NOT NULL REFERENCES categories(id),
  location      VARCHAR(150) NOT NULL,
  price_range   VARCHAR(50)  NOT NULL,
  description   TEXT,
  contact_email VARCHAR(255),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- vendor_images
CREATE TABLE IF NOT EXISTS vendor_images (
  id         SERIAL PRIMARY KEY,
  vendor_id  INT          NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  image_url  VARCHAR(500) NOT NULL,
  is_cover   BOOLEAN      NOT NULL DEFAULT FALSE
);

-- inquiries
CREATE TABLE IF NOT EXISTS inquiries (
  id          SERIAL PRIMARY KEY,
  user_id     INT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  vendor_id   INT          NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  event_date  DATE,
  message     TEXT         NOT NULL,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_vendors_category      ON vendors(category_id);
CREATE INDEX IF NOT EXISTS idx_vendors_location       ON vendors(location);
CREATE INDEX IF NOT EXISTS idx_inquiries_user         ON inquiries(user_id);
CREATE INDEX IF NOT EXISTS idx_vendor_images_vendor   ON vendor_images(vendor_id);
