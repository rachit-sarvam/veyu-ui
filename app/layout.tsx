import { Footer } from '@/components/landing/footer';
import { Navigation } from '@/components/landing/navigation';
import { ScrollProgress } from '@/components/magicui/scroll-progress';
import { cn } from '@/lib/utils';
import ClientProviders from '@/providers/client-providers';
import { Metadata } from 'next';
import React from 'react';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'Veyu - AI-Powered Automation Solutions',
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION! },
  description:
    'Veyu transforms businesses with intelligent AI automation. Scale your operations 10x faster with custom AI agents, workflow automation, and enterprise-grade solutions.',
  keywords:
    'Veyu, AI automation, workflow automation, AI agents, business automation, AI consulting, chatbots, enterprise AI',
  openGraph: {
    title: 'Veyu - Transform Your Business with AI',
    description: 'Intelligent automation solutions that scale your business beyond limits',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('antialiased bg-background overflow-x-hidden')}>
        <ClientProviders>
          <ScrollProgress />
          <Navigation />
          <main>{children}</main>
          <Footer />
          <Toaster position="top-right" offset={15} />
        </ClientProviders>
      </body>
    </html>
  );
}
