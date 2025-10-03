'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShimmerButton } from '../magicui/shimmer-button';

export function Navigation() {
  const router = useRouter();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const rect = element.getBoundingClientRect();
      const scrollTop = window.scrollY + rect.top - 80;
      window.scrollTo({
        top: Math.max(0, scrollTop),
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <Link href="/" className="flex items-center group gap-2">
          <Image src="/assets/logo.svg" alt="veyu" width={16} height={16} />
          <h2 className="text-xl font-twk font-semibold">veyu</h2>
        </Link>

        <div className="hidden lg:flex items-center space-x-8">
          <Link
            href="/#services"
            className="nav-underline text-foreground hover:text-primary transition-colors"
          >
            Services
          </Link>
          <Link
            href="/#about-us"
            className="nav-underline text-foreground hover:text-primary transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/#work"
            className="nav-underline text-foreground hover:text-primary transition-colors"
          >
            Work
          </Link>
        </div>

        <ShimmerButton
          onClick={() => router.push('/contact-us')}
          className="text-base font-medium group p-1 px-3"
          shimmerSize="0.07em"
        >
          <span className="flex items-center">
            Schedule a call
            <ArrowUpRight className="h-5 w-5 ml-1 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1" />
          </span>
        </ShimmerButton>
      </div>
    </div>
  );
}
