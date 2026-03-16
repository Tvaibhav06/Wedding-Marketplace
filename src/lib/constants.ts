export const categoryOptions = ["All", "Photography", "Catering", "Decor", "Venues"];

export const cityOptions = ["All", "Jaipur", "Mumbai", "Delhi", "Bangalore"];

export const budgetOptions = [
  { label: "Any", value: "any" },
  { label: "Under ₹50K", value: "under50k" },
  { label: "₹50K–₹1L", value: "50k-1l" },
  { label: "₹1L–₹2L", value: "1l-2l" },
  { label: "Above ₹2L", value: "above2l" },
];

export const priceRangeMap: Record<string, string> = {
  'under50k': 'Under ₹50,000',
  '50k-1l': '₹50,000 - ₹1,00,000',
  '1l-2l': '₹1,00,000 - ₹2,00,000',
  'above2l': '₹2,00,000+'
};
