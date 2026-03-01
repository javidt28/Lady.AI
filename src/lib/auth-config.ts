export const clerkEnabled =
  Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) &&
  String(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY).startsWith("pk_") &&
  Boolean(process.env.CLERK_SECRET_KEY);
