import { auth } from "@clerk/nextjs/server";
import { getStripe, hasStripe } from "@/lib/stripe";

export async function POST() {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  if (!hasStripe()) {
    return Response.json(
      {
        error:
          "Stripe is not configured yet. Set STRIPE_SECRET_KEY and replace placeholder price id.",
      },
      { status: 400 },
    );
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";

  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: "price_placeholder", quantity: 1 }],
    success_url: `${appUrl}/dashboard?billing=success`,
    cancel_url: `${appUrl}/dashboard?billing=cancelled`,
    metadata: {
      clerkUserId: userId,
    },
  });

  return Response.json({ url: session.url });
}
