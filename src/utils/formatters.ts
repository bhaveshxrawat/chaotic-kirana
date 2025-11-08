// Format currency for Indian Rupees
export const formatPrice = (price: number): string => {
  return `₹${price}`;
};

// Format item count
export const formatItemCount = (count: number): string => {
  return `${count} Item(s)`;
};