'use client';

import { Navigation } from '@/components/landing/navigation';
import { TextReveal } from '@/components/magicui/text-reveal';
import { Button } from '@/components/ui/forms/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Common',
    price: '$0',
    period: '/monthly',
    description: 'For individuals and teams getting started with Huly.',
    features: [
      'Unlimited users',
      'Unlimited Huly Objects',
      '10GB Storage per Workspace',
      '10GB Video/Audio Traffic',
      'AI — TBD',
    ],
    cta: 'Start Free',
    popular: true,
    highlight: true,
  },
  {
    name: 'Rare',
    price: '$19',
    period: '.99/monthly',
    description: 'For individual creatives, freelancers, and micro-agencies.',
    features: [
      'Unlimited users',
      'Unlimited Huly Objects',
      '100GB Storage',
      '100GB Video / Audio Traffic',
      'AI — TBD',
    ],
    cta: 'Start Free',
    popular: false,
    highlight: false,
  },
  {
    name: 'Epic',
    price: '$99',
    period: '.99/monthly',
    description: 'For professional creative companies and small businesses.',
    features: [
      'Unlimited users',
      'Unlimited Huly Objects',
      '1TB Storage',
      '500GB Video / Audio Traffic',
      'AI — TBD',
    ],
    cta: 'Start Free',
    popular: false,
    highlight: false,
  },
  {
    name: 'Legendary',
    price: '$399',
    period: '.99/monthly',
    description: 'Best for large multiple teams that need maximum capabilities.',
    features: [
      'Unlimited users',
      'Unlimited Huly Objects',
      '10TB Storage',
      '2TB Video / Audio Traffic',
      'AI — TBD',
    ],
    cta: 'Start Free',
    popular: false,
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-6">Huly Pricing</h1>
          </motion.div>
        </div>
      </section>

      {/* Text Reveal Section 1 */}
      <TextReveal>
        The Huly team prioritizes open software, ensuring Huly remains free. To sustain cloud
        operations and further development, cloud users will be charged for consumed cloud
        resources.
      </TextReveal>

      {/* Text Reveal Section 2 */}
      <TextReveal>
        These resources currently fall into three categories: storage, network and compute.
      </TextReveal>

      {/* Text Reveal Section 3 */}
      <TextReveal>
        Storage charges depend on data size, excluding Huly objects but including attachments. Users
        can have unlimited Huly objects without storage limitations, but documents, images and
        videos are counted based on the plan.
      </TextReveal>

      {/* Pricing Cards Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">Huly pricing plans</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 transition-all duration-300 hover:scale-105 ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 shadow-2xl shadow-emerald-100/50'
                    : 'bg-muted/50 border border shadow-xl hover:shadow-2xl hover:border'
                }`}
                style={
                  plan.highlight
                    ? {
                        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
                        color: 'white',
                        boxShadow: '0 0 40px rgba(59, 130, 246, 0.3)',
                      }
                    : {}
                }
              >
                {/* Glowing border effect for highlighted card */}
                {plan.highlight && (
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-3xl blur opacity-75 animate-pulse"></div>
                )}

                <div
                  className={`relative ${plan.highlight ? 'text-primary-foreground' : 'text-foreground'}`}
                >
                  <div className="mb-8">
                    <h3
                      className={`text-body-lg font-bold mb-2 ${plan.highlight ? 'text-emerald-200' : 'text-muted-foreground'}`}
                    >
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline mb-4">
                      <span className="text-3xl md:text-4xl font-bold">{plan.price}</span>
                      <span
                        className={`ml-1 ${plan.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p
                      className={`text-sm ${plan.highlight ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check
                          className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                            plan.highlight ? 'text-emerald-300' : 'text-emerald-500'
                          }`}
                        />
                        <span
                          className={`text-sm ${plan.highlight ? 'text-primary-foreground/90' : 'text-gray-700'}`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full py-3 rounded-full font-medium transition-all duration-300 ${
                      plan.highlight
                        ? 'bg-white text-blue-600 hover:bg-gray-100 shadow-lg'
                        : 'bg-gray-900 hover:bg-gray-800 text-primary-foreground hover:shadow-lg'
                    }`}
                    onClick={() => window.open('https://calendly.com/veyu', '_blank')}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
