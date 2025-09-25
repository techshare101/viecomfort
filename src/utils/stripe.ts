import { loadStripe, Stripe } from '@stripe/stripe-js';

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
  }
  return stripePromise;
};

interface CheckoutOptions {
  priceId: string;
  mode: 'subscription' | 'payment';
  successUrl: string;
  cancelUrl: string;
}

export async function redirectToCheckout({ priceId, mode, successUrl, cancelUrl }: CheckoutOptions) {
  const stripe = await getStripe();
  if (!stripe) throw new Error('Failed to load Stripe');

  const { error } = await stripe.redirectToCheckout({
    mode,
    lineItems: [{ price: priceId, quantity: 1 }],
    successUrl,
    cancelUrl,
  });

  if (error) throw new Error(error.message);
}