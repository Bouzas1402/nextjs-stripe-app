export interface Product {
  id: string;
  priceId: string;
  productId: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  customerId?: string; // ID del cliente en Stripe (referencia al de User)
  interval?: 'monthly' | 'yearly' | 'one-time';
  createdAt: Date;
  updatedAt: Date;
}
