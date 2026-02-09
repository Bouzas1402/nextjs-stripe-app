export interface Transaction {
  id: string;
  stripeId: string;
  priceId: string;
  productId: string;
  customerId?: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  interval?: 'monthly' | 'yearly' | 'one-time';
  status: 'completed' | 'pending' | 'canceled';
  createdAt: Date;
  updatedAt: Date;
}
