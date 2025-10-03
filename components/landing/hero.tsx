'use client';

import { ShimmerButton } from '@/components/magicui/shimmer-button';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Highlighter } from '../magicui/highlighter';
import { ShinyButton } from '../magicui/shiny-button';

export function Hero() {
  const router = useRouter();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Company logos and alt text

  return (
    <section id="hero" className="relative overflow-hidden flex flex-col h-[80vh] py-8 gap-16">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="text-center max-w-5xl mx-auto space-y-6">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center mb-4"
          >
            <div className="bg-white rounded-full p-2 border border-primary/10 shadow-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm">Explore the Power of AI Automation</span>
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <div>
            <h1 className="font-twk font-normal text-4xl leading-tight sm:text-6xl md:text-7xl text-heading mb-12">
              <span className="block pb-2">
                <Highlighter action="underline" color="#FFA500">
                  Workflows
                </Highlighter>
                , Reimagined.
              </span>
            </h1>
          </div>
          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-body-lg max-w-3xl mx-auto mb-12 text-muted-foreground"
          >
            We design and build custom AI automations that eliminate repetitive tasks, unlock your
            team's potential, and give you a clear view of your operations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-row items-center justify-center gap-4 mb-16"
          >
            <ShimmerButton
              onClick={() => router.push('/contact-us')}
              className="text-base font-medium group"
              shimmerSize="0.07em"
            >
              <span className="flex items-center">
                Schedule a Call
                <ArrowUpRight className="h-5 w-5 ml-1 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1" />
              </span>
            </ShimmerButton>

            <ShinyButton
              onClick={() => scrollToSection('work-insights')}
              className="text-base font-medium group px-8 py-3 rounded-full bg-white"
            >
              See our work
            </ShinyButton>
          </motion.div>
        </div>
      </div>

      <div className="text-center text-foreground py-4">
        <span className="text-primary text-sm sm:text-base block mb-4">
          Trusted by leading operations teams at...
        </span>
      </div>
    </section>
  );
}
