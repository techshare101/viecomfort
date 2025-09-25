import { loadStripe } from '@stripe/stripe-js'
import { CheckoutOptions } from '@/types/pricing'

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export async function redirectToCheckout(options: CheckoutOptions) {
  try {
    const stripe = await stripePromise

    if (!stripe) {
      throw new Error('Stripe failed to initialize')
    }

    const { error } = await stripe.redirectToCheckout({
      mode: options.mode,
      lineItems: [{ price: options.priceId, quantity: 1 }],
      successUrl: options.successUrl,
      cancelUrl: options.cancelUrl,
    })

    if (error) {
      throw error
    }
  } catch (err) {
    console.error('Error in redirectToCheckout:', err)
    throw err
  }
}

export async function createPortalSession(customerId: string) {
  try {
    const response = await fetch('/api/create-portal-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ customerId }),
    })

    const { url } = await response.json()
    window.location.href = url
  } catch (err) {
    console.error('Error in createPortalSession:', err)
    throw err
  }
}