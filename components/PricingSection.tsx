import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { redirectToCheckout } from '@/utils/stripe'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const plans = [
  {
    name: 'Basic',
    price: '9',
    emoji: '🟢',
    description: 'Perfect for seniors just starting their digital journey',
    features: [
      'Scam alerts & monthly security newsletter',
      'Access to our Digital Literacy Bootcamp Lite',
      'Email support within 24 hours'
    ],
    cta: 'Start Basic',
    color: 'gray'
  },
  {
    name: 'Plus',
    price: '29',
    emoji: '🔵',
    popular: true,
    description: 'Unlimited support + security protection',
    features: [
      'Everything in Basic, plus:',
      'Unlimited Tech Support Hotline',
      'Step-by-step screen-sharing assistance',
      'Priority email support (same day)',
      'Monthly "Tech Made Simple" workshop invite'
    ],
    cta: 'Start Free Trial',
    color: 'blue'
  },
  {
    name: 'Premium',
    price: '79',
    emoji: '🟣',
    description: 'Full peace of mind for families who want concierge-level care',
    features: [
      'Everything in Plus, plus:',
      'Cyber Guardian Program: 24/7 monitoring',
      'Personal Tech Concierge services',
      'Quarterly 1:1 Security Checkup',
      'Coverage for up to 4 seniors'
    ],
    cta: 'Get Premium Protection',
    color: 'purple'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  },
  hover: {
    y: -10,
    transition: {
      duration: 0.2
    }
  }
}

export function PricingSection() {
  const [loading, setLoading] = useState('')
  const isMobile = useMediaQuery('(max-width: 640px)')
  
  const handleSubscribe = async (priceId: string, planName: string) => {
    try {
      setLoading(planName)
      await redirectToCheckout({
        priceId,
        mode: 'subscription',
        successUrl: `${window.location.origin}/dashboard?success=true`,
        cancelUrl: `${window.location.origin}/pricing?canceled=true`
      })
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading('')
    }
  }
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, transparent plans
          </h2>
          <p className="text-xl text-gray-600">
            Built for peace of mind — choose the plan that's right for your family
          </p>
        </div>

        {/* Pricing Cards */}
<motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={`grid gap-8 max-w-6xl mx-auto ${
            isMobile ? '' : 'md:grid-cols-3'
          }`}>
          {plans.map((plan) => (
<motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover="hover"
              className={`relative rounded-2xl border ${
                plan.popular
                  ? 'border-blue-500 shadow-blue-100'
                  : 'border-gray-200'
              } shadow-xl bg-white p-8 ${
                plan.popular ? 'shadow-2xl' : 'shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 mx-auto w-32 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-3 py-1 text-sm font-medium text-white text-center">
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className="text-2xl mb-4">{plan.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name} Plan
                </h3>
                <div className="flex items-center justify-center mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <span className="ml-3 text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
<button
                onClick={() => handleSubscribe(plan.stripePriceId, plan.name)}
                disabled={loading === plan.name}
                className={`w-full rounded-lg px-4 py-3 text-center font-semibold text-white transition-all relative ${
                  loading === plan.name ? 'opacity-75 cursor-not-allowed' : ''} ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : plan.name === 'Premium'
                    ? 'bg-purple-600 hover:bg-purple-700'
                    : 'bg-gray-600 hover:bg-gray-700'
                }`}
              >
                {plan.cta}
                {loading === plan.name && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin" />
                  </motion.div>
                )}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Special Offers */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            🎁 Special Offers
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="rounded-lg bg-green-50 p-6">
              <h4 className="font-semibold text-green-900 mb-2">
                Free Bootcamp Starter Pack
              </h4>
              <p className="text-green-700">
                Get instant access with any plan subscription
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 p-6">
              <h4 className="font-semibold text-blue-900 mb-2">
                Referral Rewards
              </h4>
              <p className="text-blue-700">
                Invite a friend → you both get 1 month free
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center text-gray-600">
          <p>Cancel anytime • No hidden fees • 30-day money-back guarantee</p>
        </div>
      </div>
    </section>
  )
}