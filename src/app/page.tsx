"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Shield,
  Phone,
  ChevronRight,
  Clock,
  Users,
  Heart,
} from 'lucide-react';
import { speak } from '@/components/accessibility';
import { transitions } from '@/utils/transitions';

const services = [
  {
    title: 'Digital Literacy Bootcamps',
    description: 'Learn essential tech skills at your own pace with patient instructors',
    icon: GraduationCap,
    href: '/bootcamps',
    color: 'bg-blue-600 hover:bg-blue-700',
    ariaLabel: 'Explore our digital literacy bootcamps',
  },
  {
    title: 'Cyber Guardian',
    description: 'Stay protected online with our senior-friendly security service',
    icon: Shield,
    href: '/guardian',
    color: 'bg-green-600 hover:bg-green-700',
    ariaLabel: 'Access Cyber Guardian protection',
  },
  {
    title: 'Tech Concierge',
    description: '24/7 personal tech support from friendly experts',
    icon: Phone,
    href: '/concierge',
    color: 'bg-purple-600 hover:bg-purple-700',
    ariaLabel: 'Connect with our Tech Concierge service',
  },
];

const features = [
  {
    title: 'Learn at Your Pace',
    description: 'No rush, no pressure - just patient guidance when you need it',
    icon: Clock,
  },
  {
    title: 'Family Updates',
    description: 'Keep your loved ones informed of your digital journey',
    icon: Users,
  },
  {
    title: 'Senior-First Design',
    description: 'Large text, clear buttons, and simple navigation',
    icon: Heart,
  },
];

export default function HomePage() {
  // Welcome announcement
  useEffect(() => {
    speak('Welcome to VieComfort, your friendly tech support companion');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        initial="initial"
        animate="animate"
        variants={transitions.variants.fadeIn}
        className="py-20 px-6 text-center max-w-5xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Tech Support Made Simple for Seniors
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
          Friendly, patient help with everyday technology — peace of mind for families,
          independence for seniors.
        </p>

        {/* Get Started Button */}
        <Link
          href="/dashboard"
          className="inline-flex items-center px-8 py-4 text-xl font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          onClick={() => speak('Taking you to your dashboard')}
          role="button"
          aria-label="Get started with VieComfort"
        >
          Get Started
          <ChevronRight className="ml-2 h-6 w-6" />
        </Link>
      </motion.section>

      {/* Services Section */}
      <section
        className="py-16 px-6"
        aria-labelledby="services-heading"
      >
        <h2
          id="services-heading"
          className="text-3xl font-bold text-center mb-12"
        >
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Link
                href={service.href}
                className="block h-full"
                onClick={() => speak(`Opening ${service.title}`)}
              >
                <div
                  className="h-full p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  role="article"
                  aria-label={service.ariaLabel}
                >
                  <service.icon className="w-12 h-12 mb-6 text-gray-700" />
                  <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-600">{service.description}</p>
                  <div className={`mt-6 inline-flex items-center px-6 py-3 text-white rounded-lg ${service.color}`}>
                    Learn More
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section
        className="py-16 px-6 bg-white"
        aria-labelledby="features-heading"
      >
        <div className="max-w-6xl mx-auto">
          <h2
            id="features-heading"
            className="text-3xl font-bold text-center mb-12"
          >
            Why Choose VieComfort?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-lg text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of seniors enjoying stress-free technology use.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center px-8 py-4 text-xl font-medium text-white bg-green-600 rounded-xl hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            onClick={() => speak('Taking you to your dashboard to get started')}
            role="button"
            aria-label="Begin your VieComfort journey"
          >
            Start Your Journey
            <ChevronRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}