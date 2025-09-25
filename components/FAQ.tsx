import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { FAQ as FAQType } from '@/types/pricing'

const faqs: FAQType[] = [
  {
    question: "What's included in the Basic plan?",
    answer: "The Basic plan includes scam alerts, monthly security newsletter, and access to our Digital Literacy Bootcamp Lite. You'll also get email support with 24-hour response time.",
    category: 'pricing'
  },
  {
    question: "How does the Tech Support Hotline work?",
    answer: "Our Plus and Premium members get unlimited access to our dedicated support line. Our patient team is available to help with any tech questions or issues, no matter how basic they might seem.",
    category: 'support'
  },
  {
    question: "What is the Cyber Guardian Program?",
    answer: "Available in our Premium plan, Cyber Guardian provides 24/7 monitoring of digital activity for potential scams or security threats. We send real-time alerts and actionable guidance to keep seniors safe online.",
    category: 'features'
  },
  {
    question: "Can I change plans or cancel anytime?",
    answer: "Yes! You can upgrade, downgrade, or cancel your subscription at any time. No long-term contracts, no hidden fees.",
    category: 'pricing'
  },
  {
    question: "How do I schedule a video support session?",
    answer: "Plus and Premium members can easily schedule video support through our dashboard. Pick a time that works for you, and we'll send a confirmation with simple join instructions.",
    category: 'support'
  },
]

function FAQItem({ faq }: { faq: FAQType }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      layout
      className="border-b border-gray-200 py-4"
      initial={false}
    >
      <button
        className="flex w-full items-center justify-between text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium text-gray-900">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-5 w-5 text-gray-500" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-gray-600">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Frequently Asked Questions
        </h2>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <motion.div layout className="divide-y divide-gray-200">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} faq={faq} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}