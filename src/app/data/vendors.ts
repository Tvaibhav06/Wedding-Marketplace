export interface VendorData {
  id: string;
  name: string;
  category: string;
  location: string;
  city: string;
  price: string;
  priceRange: string;
  image: string;
  galleryImages: string[];
  email: string;
  description: string;
  services: string[];
}

export const vendors: VendorData[] = [
  {
    id: "lens-and-love-studio",
    name: "Lens & Love Studio",
    category: "Photography",
    location: "Jaipur",
    city: "Jaipur",
    price: "₹80K–₹1.5L",
    priceRange: "50k-1l",
    image: "https://images.unsplash.com/photo-1669789743645-cf4fc312c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1669789743645-cf4fc312c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1627364155535-9ed50e63aece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "studio@lensandlove.in",
    description:
      "Lens & Love Studio is a boutique wedding photography studio based in the Pink City of Jaipur. With over 8 years of experience capturing love stories across Rajasthan, we bring an artistic, documentary-style approach to wedding photography. Our team of dedicated photographers ensures that every fleeting moment — from the emotional baraat to the sacred saat pheras — is preserved forever with warmth and authenticity.",
    services: [
      "Full-day wedding coverage",
      "Edited digital album (500+ photos)",
      "Pre-wedding shoot",
      "2 professional photographers",
    ],
  },
  {
    id: "the-grand-mandap",
    name: "The Grand Mandap",
    category: "Venues",
    location: "Mumbai",
    city: "Mumbai",
    price: "₹2L–₹5L",
    priceRange: "above2l",
    image: "https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "bookings@grandmandap.com",
    description:
      "The Grand Mandap is Mumbai's premier wedding venue, offering an opulent setting for your most cherished celebration. Nestled in the heart of the city, our stunning halls accommodate intimate gatherings of 50 to lavish celebrations of 2,000 guests. From our ornate ballrooms to our lush garden terrace, every space is designed to transform your vision into an unforgettable reality.",
    services: [
      "Multiple halls & garden spaces",
      "In-house catering for 2000+ guests",
      "Dedicated wedding planning team",
      "Complimentary bridal suite",
    ],
  },
  {
    id: "bloom-and-blossom-decor",
    name: "Bloom & Blossom Decor",
    category: "Decor",
    location: "Delhi",
    city: "Delhi",
    price: "₹1L–₹3L",
    priceRange: "1l-2l",
    image: "https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "hello@bloomandblossom.in",
    description:
      "Bloom & Blossom Decor is Delhi's most sought-after wedding decoration studio. Our team of passionate designers crafts breathtaking floral arrangements and immersive decor themes that reflect your unique love story. From traditional marigold mandaps to contemporary minimalist setups, we bring your dream wedding aesthetic to life with meticulous attention to detail.",
    services: [
      "Custom mandap design & setup",
      "Floral arrangements for all functions",
      "Stage decoration & backdrop",
      "Table centerpieces & lighting",
    ],
  },
  {
    id: "royal-feast-catering",
    name: "Royal Feast Catering",
    category: "Catering",
    location: "Jaipur",
    city: "Jaipur",
    price: "₹800–₹1500/plate",
    priceRange: "50k-1l",
    image: "https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1669789743645-cf4fc312c2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "orders@royalfeast.in",
    description:
      "Royal Feast Catering brings the authentic flavors of Rajasthan to your wedding celebration. Our master chefs specialize in traditional Indian cuisine — from elaborate Dal Baati Churma to modern fusion appetizers. We handle everything from intimate mehendi gatherings to grand wedding banquets, ensuring your guests enjoy a royal dining experience.",
    services: [
      "Traditional & modern Indian cuisine",
      "Live counters (chaat, tawa, biryani)",
      "Professional serving staff",
      "Setup & cleanup included",
    ],
  },
  {
    id: "celestial-frames",
    name: "Celestial Frames",
    category: "Photography",
    location: "Bangalore",
    city: "Bangalore",
    price: "₹60K–₹1.2L",
    priceRange: "50k-1l",
    image: "https://images.unsplash.com/photo-1627364155535-9ed50e63aece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1627364155535-9ed50e63aece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "hello@celestialframes.co",
    description:
      "Celestial Frames is Bangalore's leading wedding photography studio, known for our cinematic storytelling and timeless imagery. We blend traditional and contemporary styles to create photographs that feel both authentic and artistically stunning. Our expert team has covered over 300 weddings across South India.",
    services: [
      "Full wedding & pre-wedding shoots",
      "Cinematic video highlights",
      "Same-day edit teaser",
      "Physical album design & print",
    ],
  },
  {
    id: "petal-palace-decor",
    name: "Petal Palace Decor",
    category: "Decor",
    location: "Mumbai",
    city: "Mumbai",
    price: "₹80K–₹2L",
    priceRange: "1l-2l",
    image: "https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1762068863020-4ca97ec60cb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "design@petalpalace.in",
    description:
      "Petal Palace Decor transforms wedding spaces into breathtaking floral wonderlands. Based in Mumbai, our expert designers have a passion for creating lush, romantic environments that perfectly match each couple's vision. We source only the finest seasonal blooms and create arrangements that are as unique as your love story.",
    services: [
      "Full venue floral transformation",
      "Bridal bouquet & accessories",
      "Entrance decoration",
      "Photo booth setup",
    ],
  },
  {
    id: "majestic-banquets",
    name: "Majestic Banquets",
    category: "Venues",
    location: "Delhi",
    city: "Delhi",
    price: "₹3L–₹8L",
    priceRange: "above2l",
    image: "https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1532119663789-58252470755c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "events@majesticbanquets.com",
    description:
      "Majestic Banquets is Delhi NCR's most prestigious wedding destination. Our sprawling 5-acre property features multiple event spaces, including a stunning grand ballroom, an open-air amphitheater, and beautifully landscaped gardens. We offer comprehensive wedding packages with world-class hospitality.",
    services: [
      "5 unique event spaces",
      "Accommodation for 100+ guests",
      "In-house catering & bar service",
      "Full event planning & coordination",
    ],
  },
  {
    id: "spice-route-catering",
    name: "Spice Route Catering",
    category: "Catering",
    location: "Bangalore",
    city: "Bangalore",
    price: "₹600–₹1200/plate",
    priceRange: "under50k",
    image: "https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    galleryImages: [
      "https://images.unsplash.com/photo-1666916990621-88c594bdc84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900",
      "https://images.unsplash.com/photo-1719665762131-6c79dac9e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      "https://images.unsplash.com/photo-1706741921206-837f9e326ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    ],
    email: "bookings@spiceroute.co.in",
    description:
      "Spice Route Catering celebrates the rich culinary heritage of India, bringing authentic regional flavors to your wedding celebration. From South Indian breakfast spreads to North Indian dinner feasts, our talented chefs craft memorable dining experiences. We pride ourselves on fresh ingredients, hygienic preparation, and impeccable service.",
    services: [
      "Multi-cuisine wedding menus",
      "Traditional South & North Indian specials",
      "Dessert stations & sweet counters",
      "Fully equipped mobile kitchen",
    ],
  },
];
