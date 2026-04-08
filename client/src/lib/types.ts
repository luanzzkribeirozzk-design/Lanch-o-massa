export type ProductCategory = 'combos' | 'hamburguer-tradicional' | 'hamburguer-especial' | 'pastel' | 'panqueca' | 'espaguete' | 'baguete' | 'hot-dog' | 'bebidas' | 'batata-frita';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  available: boolean;
  category: ProductCategory;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: ProductCategory;
}

export interface CustomerData {
  name: string;
  street: string;
  number: string;
  neighborhood: string;
  phone?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerData;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered';
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'admin';
  createdAt: Date;
}
