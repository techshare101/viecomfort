export interface PricingPlan {
  name: string
  price: string
  emoji: string
  description: string
  features: string[]
  cta: string
  color: 'gray' | 'blue' | 'purple'
  popular?: boolean
  stripePriceId: string // Stripe price ID for subscription
}

export interface SpecialOffer {
  title: string
  description: string
  type: 'primary' | 'secondary'
}

export interface FAQ {
  question: string
  answer: string
  category: 'pricing' | 'support' | 'features'
}

export interface CheckoutOptions {
  priceId: string
  mode: 'subscription'
  successUrl: string
  cancelUrl: string
}
