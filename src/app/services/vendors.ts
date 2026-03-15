import { useQuery } from '@tanstack/react-query';
import api from '../../lib/axios';

const priceRangeMap: Record<string, string> = {
  'under50k': 'Under ₹50,000',
  '50k-1l': '₹50,000 - ₹1,00,000',
  '1l-2l': '₹1,00,000 - ₹2,00,000',
  'above2l': '₹2,00,000+'
};

const mapVendorListItem = (v: any) => ({
  id: v.id,
  name: v.name,
  category: v.category,
  location: v.location,
  city: v.location,
  price: priceRangeMap[v.price_range] || v.price_range,
  priceRange: v.price_range,
  rating: 4.8,
  reviews: 24,
  image: v.cover_image,
  galleryImages: [v.cover_image],
  description: v.description,
  services: ["Service"],
  email: v.contact_email
});

export const fetchVendors = async (filters?: { category?: string; location?: string; priceRange?: string }) => {
  const params = new URLSearchParams();
  if (filters?.category && filters.category !== 'All') params.append('category', filters.category);
  if (filters?.location && filters.location !== 'All') params.append('location', filters.location);
  if (filters?.priceRange && filters.priceRange !== 'any') params.append('priceRange', filters.priceRange);
  
  const response = await api.get('/vendors', { params });
  return response.data.data.map(mapVendorListItem);
};

export const fetchVendorById = async (id: string) => {
  const response = await api.get(`/vendors/${id}`);
  const v = response.data.data;
  const galleryImages = v.images?.map((img: any) => img.url) || [];
  return {
    id: v.id,
    name: v.name,
    category: v.category,
    location: v.location,
    city: v.location,
    price: priceRangeMap[v.price_range] || v.price_range,
    priceRange: v.price_range,
    rating: 4.9,
    reviews: 42,
    image: galleryImages[0] || "",
    galleryImages: galleryImages.length ? galleryImages : [""],
    description: v.description,
    services: v.category === 'Photography' ? ["Candid Photography", "Pre-wedding Shoots"] : 
               v.category === 'Decor' ? ["Floral setups", "Theme decor"] : ["Premium Service", "Custom Packages"],
    email: v.contact_email
  };
};

export const useVendors = (filters?: { category?: string; location?: string; priceRange?: string }) => {
  return useQuery({
    queryKey: ['vendors', filters],
    queryFn: () => fetchVendors(filters),
  });
};

export const useVendor = (id: string) => {
  return useQuery({
    queryKey: ['vendors', id],
    queryFn: () => fetchVendorById(id),
    enabled: !!id,
  });
};
