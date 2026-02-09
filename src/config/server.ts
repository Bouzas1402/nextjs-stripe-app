import 'server-only';

type Environments = 'sandbox' | 'production';

export const serverConfig: {
  db: { uri?: string | undefined };
  stripe: { apiKey?: string | undefined; webhookSecret?: string | undefined };
} = {
  db: {
    uri: process.env.MONGODB_URI
  },
  stripe: {
    apiKey: process.env.STRIPE_SECRET_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET
  }
};

export type ServerConfig = typeof serverConfig;
