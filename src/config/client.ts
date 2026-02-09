'use client';
type Environments = 'sandbox' | 'production';

export const clientConfig: {
  stripe: { publishableKey?: string | undefined };
} = {
  stripe: {
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  }
};

export type ClientConfig = typeof clientConfig;
