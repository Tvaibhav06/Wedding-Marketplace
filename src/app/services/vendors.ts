import { useQuery } from '@tanstack/react-query';
import api from '../../lib/axios';
import { priceRangeMap } from '../../lib/constants';

export interface IVendor {
  id: string;
  name: string;
  category: string;
  location: string;
  city: string;
  price: string;
  priceRange: string;
  rating: number;
  reviews: number;
  image: string;
  galleryImages: string[];
  description: string;
  services: string[];
  email: string;
}

const mapVendorListItem = (v: any): IVendor => ({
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

export const fetchVendors = async (filters?: { category?: string; location?: string; priceRange?: string; limit?: number }) => {
  const params = new URLSearchParams();
  if (filters?.category && filters.category !== 'All') params.append('category', filters.category);
  if (filters?.location && filters.location !== 'All') params.append('location', filters.location);
  if (filters?.priceRange && filters.priceRange !== 'any') params.append('priceRange', filters.priceRange);
  if (filters?.limit) params.append('limit', filters.limit.toString());
  
  const response = await api.get('/vendors', { params });
  return response.data.data.map(mapVendorListItem);
};

export const fetchVendorById = async (id: string): Promise<IVendor> => {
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

export const useVendors = (filters?: { category?: string; location?: string; priceRange?: string; limit?: number }) => {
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
