import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { serverConfig } from '@/config/server';
import { get, updateProStatus } from '@services/user.service';
import { createTransaction } from '@services/transaction.service';
import Stripe from 'stripe';

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  let event: Stripe.Event;

  try {
    if (!sig || !serverConfig.stripe.webhookSecret) {
      throw new Error('Falta stripe-signature o STRIPE_WEBHOOK_SECRET');
    }
    event = stripe.webhooks.constructEvent(body, sig, serverConfig.stripe.webhookSecret);
  } catch (err: any) {
    console.error(`❌ Error de verificación de webhook: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  try {
    let customerId: string | undefined = undefined;
    let user = null;

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        customerId = session.customer as string;
        const customerEmail = session.customer_details?.email;

        // Si el usuario no tiene customerId aún, podríamos buscarlo por email o guardarlo
        if (customerEmail) {
          user = await get({ email: customerEmail });
          if (user && !user.customerId) {
            // Aquí se podría actualizar el customerId en la DB si fuera necesario
            // Por simplicidad en este ejemplo, solo seguimos
          }
        }
        break;
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        customerId = subscription.customer as string;
        
        user = await get({ customerId });
        if (user) {
          const isActive = subscription.status === 'active';
          await updateProStatus(user.id, isActive);
          console.log(`Usuario ${user.email} actualizado a PRO: ${isActive}`);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        customerId = subscription.customer as string;

        user = await get({ customerId });
        if (user) {
          await updateProStatus(user.id, false);
          console.log(`Usuario ${user.email} suscripción cancelada`);
        }
        break;
      }

      case 'invoice.paid': {
        const invoice = event.data.object as Stripe.Invoice;
        const lineItem = invoice.lines.data[0];
        
        await createTransaction({
          stripeId: invoice.charge as string || invoice.id,
          priceId: lineItem.price?.id || '',
          productId: lineItem.price?.product as string || '',
          name: 'Pago de Suscripción',
          description: `Factura Stripe ID: ${invoice.id}`,
          price: invoice.amount_paid / 100,
          currency: invoice.currency,
          customerId: invoice.customer as string,
          interval: (lineItem.price?.recurring?.interval as any) || 'one-time',
          status: 'completed'
        });
        break;
      }

      default:
        console.log(`Evento no manejado: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Error procesando el webhook de Stripe:', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}

export async function GET() {
  return new Response('Webhook endpoint de Stripe activo', { status: 200 });
}
