'use client';

import { LinkedInLogoIcon } from '@radix-ui/react-icons';
import { ArrowUpRight, MailIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShimmerButton } from '../magicui/shimmer-button';

export function Footer() {
  const router = useRouter();
  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-white via-gray-50 to-gray-100 border-t border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 py-8 sm:py-12 lg:py-16">
          {/* Left side - Logo */}
          <div className="flex items-center justify-center lg:justify-start">
            <Link href="/" className="group transition-transform hover:scale-103 duration-300">
              <Image
                src="/assets/logo.svg"
                alt="Veyu Logo"
                width={200}
                height={200}
                className="w-28 h-28 sm:w-36 sm:h-36 lg:w-48 lg:h-48 opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </Link>
          </div>

          {/* Right side - CTA and Info */}
          <div className="flex flex-col items-center lg:items-end justify-center gap-5 sm:gap-6 text-center lg:text-right">
            {/* CTA Text */}
            <div className="space-y-2">
              <p className="text-base sm:text-xl lg:text-2xl text-gray-900 leading-snug max-w-xl">
                Start with a free, thirty minute growth mapping call.
              </p>
            </div>

            {/* CTA Button */}
            <ShimmerButton
              onClick={() => router.push('/contact-us')}
              className="text-base sm:text-lg font-medium group px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              shimmerSize="0.07em"
            >
              <span className="flex items-center gap-2">
                Schedule a call
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </ShimmerButton>

            {/* Social Links */}
            <div className="flex gap-4 items-center">
              <Link
                href="https://www.linkedin.com/company/veyuai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-blue-700 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <LinkedInLogoIcon className="h-7 w-7 sm:h-8 sm:w-8" />
              </Link>
              <Link
                href="mailto:hello@veyu.ai"
                className="text-black hover:text-red-600 transition-colors duration-200"
                aria-label="Email"
              >
                <MailIcon className="h-7 w-7 sm:h-8 sm:w-8" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-sm text-gray-600">
            {/* Footer Links */}
            <div className="flex flex-wrap gap-6 items-center justify-center sm:justify-start">
              <Link href="/terms" className="hover:text-black transition-colors duration-200">
                Terms & Conditions
              </Link>
              <span className="hidden sm:inline text-gray-300">|</span>
              <Link href="/privacy" className="hover:text-black transition-colors duration-200">
                Privacy Policy
              </Link>
            </div>

            {/* Copyright */}
            <div className="text-center sm:text-right">
              <p className="">&copy; {new Date().getFullYear()} Veyu. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
