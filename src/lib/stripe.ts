import Stripe from 'stripe';
import { serverConfig } from '@/config/server';

if (!serverConfig.stripe.apiKey) {
  throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
}

export const stripe = new Stripe(serverConfig.stripe.apiKey, {
  apiVersion: '2025-01-27.acacia', // O la versión más reciente que prefieras
  typescript: true,
});
