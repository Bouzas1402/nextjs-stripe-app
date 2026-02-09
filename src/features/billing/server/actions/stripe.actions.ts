'use server';

import { stripeService } from '@/features/billing/services/stripe.service';
import { stripe } from '@/lib/stripe';

/**
 * Server Action para obtener la URL del portal de facturación de Stripe.
 */
export async function getBillingPortalAction(email: string) {
  try {
    const url = await stripeService.getCustomerPortalUrl(email);
    return { url, error: null };
  } catch (error: unknown) {
    return {
      url: null,
      error: error instanceof Error ? error.message : 'Error desconocido'
    };
  }
}

/**
 * Server Action para crear una sesión de Checkout de Stripe.
 */
export async function createCheckoutSessionAction(priceId: string, customerEmail?: string) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/invoice?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/products?canceled=true`,
      customer_email: customerEmail,
    });

    return { url: session.url, error: null };
  } catch (error: unknown) {
    return {
      url: null,
      error: error instanceof Error ? error.message : 'Error al crear la sesión de Checkout'
    };
  }
}
