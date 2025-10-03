'use client';
import Image from 'next/image';
import { Cover } from '../ui/accertinity/cover';
import { StickyScroll } from '../ui/accertinity/sticky-scroll-reveal';

const words = [
  { text: 'We' },
  { text: 'Build' },
  { text: 'Your' },
  { text: 'Process,' },
  { text: 'Then' },
  { text: 'Automate', className: 'text-blue-500 dark:text-blue-500' },
  { text: 'It.' },
];

const aboutUsSteps = [
  {
    title: 'Discover & Map',
    description:
      'We begin with a deep dive into your current process. In a collaborative workshop, we map your workflow from end to end, identifying the biggest bottlenecks and the highest-impact opportunities for automation to deliver maximum ROI.',
    content: (
      <Image
        alt="Image for Context"
        loading="lazy"
        width="670"
        height="208"
        decoding="async"
        data-nimg="1"
        className="w-full rounded-lg object-contain"
        src="https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8d373d954728bbf48_Jasper%20Blog.avif"
        style={{ color: 'transparent' }}
      />
    ),
  },
  {
    title: 'Build & Integrate',
    description:
      'Our expert team gets to work, developing your custom AI solution. We handle all the technical complexity, ensuring seamless integration with the tools your team already uses, from your ERP and CRM to custom internal dashboards.',
    content: (
      <Image
        alt="Image for Context"
        loading="lazy"
        width="670"
        height="208"
        decoding="async"
        data-nimg="1"
        className="w-full rounded-lg object-contain"
        src="https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8e60beed1c70d2fa6_Foundations.avif"
        style={{ color: 'transparent' }}
      />
    ),
  },
  {
    title: 'Deploy & Optimize',
    description:
      'We launch your new automated workflow and closely monitor its performance to ensure it meets and exceeds your goals. We provide ongoing support and optimization, making sure your solution delivers lasting value as your business continues to scale.',
    content: (
      <Image
        alt="Image for Context"
        loading="lazy"
        width="670"
        height="208"
        decoding="async"
        data-nimg="1"
        className="w-full rounded-lg         object-contain"
        src="https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d872cf04c9de6140d8_Customer%20Stories.avif"
        style={{ color: 'transparent' }}
      />
    ),
  },
];

export function AboutUs() {
  return (
    <section className="w-full max-w-9xl mx-auto my-8 py-12" id="about-us">
      <div className="mx-auto max-w-9xl p-4 text-center pb:0 md:pb-12">
        <h2 className="text-3xl font-medium font-twk md:text-4xl lg:text-5xl">
          <Cover>How We Work</Cover>
        </h2>
        <p className="mt-4 text-lg text-foreground max-w-3xl mx-auto">
          We work closely with you to understand your business needs and goals, and then we build a
          custom AI solution that is tailored to your business.
        </p>
      </div>

      <StickyScroll content={aboutUsSteps} />
    </section>
  );
}
