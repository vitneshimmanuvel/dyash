export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  wholesalePrice: number;
  stock: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  specs: Record<string, string>;
  moq: number; // Minimum Order Quantity
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'retailer' | 'customer';
  companyName?: string;
  gst?: string;
}
