// Type definitions for product listing

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
}

// Props types
export interface ProductListPageProps {
  products: Product[];
}