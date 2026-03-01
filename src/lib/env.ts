export const env = {
  databaseUrl: process.env.DATABASE_URL,
  clerkPublishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  clerkSecretKey: process.env.CLERK_SECRET_KEY,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  appUrl: process.env.NEXT_PUBLIC_APP_URL,
};

export const hasDatabase = Boolean(env.databaseUrl);
