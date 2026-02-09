import { stripe } from '@/lib/stripe';

export class StripeService {
  /**
   * Genera el enlace al Portal de Cliente de Stripe
   */
  async getCustomerPortalUrl(email: string): Promise<string> {
    // 1. Buscar al cliente en Stripe por email
    const customers = await stripe.customers.list({ email, limit: 1 });
    const customer = customers.data[0];

    if (!customer) {
      throw new Error('Customer not found in Stripe');
    }

    // 2. Generar el enlace del Customer Portal
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customer.id,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/invoice`, // O a donde quieras que vuelva
    });
    
    return portalSession.url;
  }
}

export const stripeService = new StripeService();
