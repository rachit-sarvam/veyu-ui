import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Sample work data - in a real app, this would come from a database or CMS
const workData = {
  '1': {
    id: '1',
    title: "From Pixels to Scale: My Journey at India's No. 1 AI Startup",
    category: 'AI Engineering',
    subcategory: 'Career Journey',
    tags: ['AI Products', 'Scale'],
    date: 'Feb 24, 2025',
    author: {
      name: 'Rachit Kumar',
      role: 'Founder & CEO',
      avatar: '',
    },
    heroImage:
      'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8d373d954728bbf48_Jasper%20Blog.avif',
    metrics: [
      { value: '156K+', label: 'Lines of Code' },
      { value: '8x', label: 'Growth' },
    ],
    content: [
      {
        type: 'paragraph',
        text: "When we talk about trust in AI automation, it doesn't just come from technology—it comes from lived experience. Before founding our agency, I had the opportunity to immerse myself at the forefront of India's AI revolution: Sarvam AI, the country's leading GenAI startup.",
      },
      {
        type: 'heading',
        text: 'Entering the Fast Lane of AI Innovation',
      },
      {
        type: 'paragraph',
        text: 'I joined Sarvam as a Frontend Developer Intern, but what I stepped into was far more than just an internship. It was a crash course in building at scale. From the very first week, I was debugging complex production code, optimizing performance, and shipping features that impacted thousands of users daily.',
      },
      {
        type: 'paragraph',
        text: "The pace was relentless, but so was the growth. I wasn't just writing code; I was building bridges between AI models and real users, shaping how developers and businesses experienced Sarvam's powerful AI suite.",
      },
      {
        type: 'heading',
        text: 'Building Products That Millions Use',
      },
      {
        type: 'paragraph',
        text: 'At Sarvam, I led the frontend development for multiple flagship products:',
      },
      {
        type: 'paragraph',
        text: '<b>Sarvam Samvaad (Conversational AI Agents):</b> Over 56,000+ lines of production code, powering AI suggestions, real-time interactions, and user engagement at scale.',
      },
      {
        type: 'paragraph',
        text: "<b>API Dashboard (Public-Facing Developer Gateway):</b> Completely reimagined Sarvam's only external-facing product, taking it from a minimal setup to a full-fledged developer experience with model playgrounds, key management, and billing. Result? User growth skyrocketed from 5K to 40K+ in just 3 months, with 4K+ daily active users.",
      },
      {
        type: 'image',
        src: 'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8e60beed1c70d2fa6_Foundations.avif',
        alt: 'AI product dashboard interface',
        caption: 'Building scalable AI products that serve thousands of users daily',
      },
      {
        type: 'paragraph',
        text: '<b>Dubbing Studio:</b> Built an end-to-end UI for AI-powered dubbing and subtitling in just 2 weeks—delivering an MVP that became a core internal tool.',
      },
      {
        type: 'paragraph',
        text: "<b>Sarvam Translate:</b> Delivered a sleek, SEO-optimized UI for India's most comprehensive multilingual translation platform—supporting 22 Indian languages, LaTeX, Markdown, and more. Shipped 29K+ lines of code in just 2 days.",
      },
      {
        type: 'paragraph',
        text: "Each of these products wasn't just a project—they were proof points of how AI automation can transform industries when engineered with precision, performance, and user empathy.",
      },
      {
        type: 'heading',
        text: 'Lessons in Scale, Ownership, and Impact',
      },
      {
        type: 'paragraph',
        text: 'My time at Sarvam was as much about mindset as it was about technology. I learned to:',
      },
      {
        type: 'paragraph',
        text: '<b>Think like an engineer, not just a student</b>—optimizing for scalability, maintainability, and user experience.',
      },
      {
        type: 'paragraph',
        text: '<b>Embrace product ownership,</b> collaborating with PMs and cross-functional teams to ship features end-to-end.',
      },
      {
        type: 'paragraph',
        text: '<b>Gain real-world expertise in AI product engineering,</b> from conversational agents to multilingual translation, from analytics instrumentation to user engagement optimization.',
      },
      {
        type: 'image',
        src: 'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8f99a1440aa062825_Knowledge%20Center.avif',
        alt: 'Analytics and metrics dashboard',
        caption:
          'Driving measurable outcomes: 8x platform growth and double-digit engagement increases',
      },
      {
        type: 'paragraph',
        text: 'In total, I contributed over 156,000 lines of production code, driving measurable outcomes like 8x platform growth and double-digit engagement increases.',
      },
      {
        type: 'heading',
        text: 'Why This Matters for Our Clients',
      },
      {
        type: 'paragraph',
        text: "This journey wasn't just personal—it's the foundation of our agency today. We've lived the challenges of scaling AI from research to production, from a promising idea to a platform that serves tens of thousands.",
      },
      {
        type: 'paragraph',
        text: 'So when we build AI automation solutions for your business, we bring that same battle-tested experience, engineering rigor, and growth mindset—ensuring not just prototypes, but production-grade systems that scale with you.',
      },
      {
        type: 'callout',
        text: "In short: Before starting this agency, I helped build AI products used by thousands across India. Now, we're bringing that expertise directly to businesses like yours—so you can scale with AI, confidently.",
      },
    ],
  },
  '2': {
    id: '2',
    title: 'The Impact of AI on Customer Support Services',
    category: 'Research',
    subcategory: 'AI Applications',
    tags: ['Customer Service', 'Automation'],
    date: 'Aug 21, 2025',
    author: {
      name: 'Rachit Srivastava',
      role: 'Founder & CEO',
      avatar: '/assets/logo.svg',
    },
    heroImage:
      'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8e60beed1c70d2fa6_Foundations.avif',
    metrics: [
      { value: '67%', label: 'Faster Response' },
      { value: '45%', label: 'Satisfaction' },
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Artificial Intelligence is revolutionizing customer support services across industries, transforming how businesses interact with their customers and resolve issues. Our comprehensive research analyzes the profound impact of AI technologies on modern customer service operations.',
      },
      {
        type: 'heading',
        text: 'The Evolution of Customer Support',
      },
      {
        type: 'paragraph',
        text: 'Traditional customer support models relied heavily on human agents handling repetitive queries, leading to long wait times and inconsistent service quality. The integration of AI-powered chatbots and intelligent routing systems has fundamentally changed this landscape.',
      },
      {
        type: 'image',
        src: 'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8d373d954728bbf48_Jasper%20Blog.avif',
        alt: 'AI chatbot interface showing customer interaction',
        caption: 'Modern AI-powered customer support interfaces',
      },
      {
        type: 'paragraph',
        text: 'Our research reveals that companies implementing AI-driven customer support solutions experience an average of 67% reduction in response times and 45% improvement in customer satisfaction scores. These systems can handle multiple languages, provide 24/7 availability, and maintain consistent service quality.',
      },
      {
        type: 'heading',
        text: 'Understanding Context and Emotion',
      },
      {
        type: 'paragraph',
        text: 'The sophistication of natural language processing has enabled AI systems to understand context, emotion, and intent behind customer queries. This advancement allows for more personalized and empathetic responses, bridging the gap between automated and human-like interactions.',
      },
      {
        type: 'image',
        src: 'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8f99a1440aa062825_Knowledge%20Center.avif',
        alt: 'Customer satisfaction metrics dashboard',
        caption: 'Real-time customer satisfaction metrics and analytics',
      },
      {
        type: 'callout',
        text: 'The future of customer support lies in the seamless integration of AI and human expertise. While AI handles routine inquiries and provides instant responses, human agents focus on complex issues that require emotional intelligence and creative problem-solving.',
      },
    ],
  },
  '3': {
    id: '3',
    title: 'Generative UI: The Future of User Interfaces',
    category: 'Blog',
    subcategory: 'Design & UX',
    tags: ['Generative AI', 'UI/UX'],
    date: 'Aug 19, 2025',
    author: {
      name: 'Rachit Srivastava',
      role: 'Founder & CEO',
      avatar: '/assets/logo.svg',
    },
    heroImage:
      'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8f99a1440aa062825_Knowledge%20Center.avif',
    metrics: [
      { value: '35%', label: 'Engagement' },
      { value: '42%', label: 'Satisfaction' },
    ],
    content: [
      {
        type: 'paragraph',
        text: 'Generative User Interfaces represent the next frontier in digital design, where artificial intelligence creates adaptive, personalized interfaces that evolve based on user behavior and preferences. This paradigm shift is redefining how we think about user experience design.',
      },
      {
        type: 'heading',
        text: 'Breaking the Static Paradigm',
      },
      {
        type: 'paragraph',
        text: 'Traditional UI design follows static patterns and predetermined layouts that remain constant across all users. Generative UI breaks these constraints by leveraging machine learning algorithms to create dynamic interfaces that adapt in real-time to individual user needs and contexts.',
      },
      {
        type: 'image',
        src: 'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8d373d954728bbf48_Jasper%20Blog.avif',
        alt: 'Dynamic UI components adapting to user preferences',
        caption: 'AI-powered interfaces adapting to user behavior in real-time',
      },
      {
        type: 'paragraph',
        text: 'The technology behind generative UI combines advanced AI models with sophisticated design systems. These systems analyze user interaction patterns, device capabilities, accessibility needs, and contextual factors to generate optimal interface configurations for each unique scenario.',
      },
      {
        type: 'heading',
        text: 'Measurable Impact on User Engagement',
      },
      {
        type: 'paragraph',
        text: 'Early adopters of generative UI technology report significant improvements in user engagement metrics. Average session durations increase by 35%, task completion rates improve by 28%, and user satisfaction scores rise by 42% when compared to traditional static interfaces.',
      },
      {
        type: 'image',
        src: 'https://cdn.prod.website-files.com/6807ee8d73c233fb82842313/68adf3d8e60beed1c70d2fa6_Foundations.avif',
        alt: 'User engagement analytics showing improvement metrics',
        caption: 'Analytics dashboard showing improved engagement with generative UI',
      },
      {
        type: 'callout',
        text: "As we look toward the future, generative UI will become increasingly sophisticated, incorporating voice interfaces, gesture recognition, and even predictive elements that anticipate user needs before they're explicitly expressed.",
      },
    ],
  },
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { id } = await params;
  const work = workData[id as keyof typeof workData];

  if (!work) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="border-b border-neutral-200">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          {/* Article Header */}
          <div className="py-12 md:py-16 lg:py-20">
            {/* Category Tags */}
            <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-8">
              <span className="px-3 md:px-4 py-1.5 md:py-2 bg-neutral-100 text-neutral-700 text-xs md:text-sm rounded-full">
                {work.category}
              </span>
              {work.subcategory && (
                <span className="px-3 md:px-4 py-1.5 md:py-2 bg-neutral-100 text-neutral-700 text-xs md:text-sm rounded-full">
                  {work.subcategory}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-neutral-900 leading-[1.1] max-w-5xl font-twk">
              {work.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-8 md:py-12">
        <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden bg-neutral-100">
          <Image src={work.heroImage} alt={work.title} fill className="object-cover" priority />
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Article Content */}
            <article className="lg:col-span-8 max-w-3xl">
              <div className="space-y-6">
                {work.content.map((section, index) => {
                  if (section.type === 'paragraph') {
                    return (
                      <p
                        key={index}
                        className="text-neutral-700 text-base md:text-lg leading-[1.8] mb-6 md:mb-8 font-light"
                        dangerouslySetInnerHTML={{ __html: section.text }}
                      />
                    );
                  } else if (section.type === 'heading') {
                    return (
                      <div key={index} className="mt-16 md:mt-20 mb-8 md:mb-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-neutral-900 font-twk leading-tight">
                          {section.text}
                        </h2>
                      </div>
                    );
                  } else if (section.type === 'image') {
                    return (
                      <figure key={index} className="my-10 md:my-12 -mx-4 md:mx-0">
                        <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-none md:rounded-xl overflow-hidden bg-neutral-100">
                          <Image
                            src={section.src}
                            alt={section.alt}
                            fill
                            className="object-cover"
                          />
                        </div>
                        {section.caption && (
                          <figcaption className="text-sm text-neutral-500 italic mt-4 px-4 md:px-0 text-center">
                            {section.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  } else if (section.type === 'callout') {
                    return null;
                  }
                  return null;
                })}
              </div>
            </article>

            {/* Sidebar CTA */}
            <aside className="lg:col-span-4">
              <div className="sticky top-8 space-y-5">
                {/* Main CTA Card with Glassmorphism */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-50 via-white to-neutral-50/80 backdrop-blur-xl border border-neutral-200/60 p-8 shadow-sm">
                  {/* Subtle mesh pattern */}
                  <div
                    className="absolute inset-0 opacity-[0.015]"
                    style={{
                      backgroundImage: `radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.15) 1px, transparent 0)`,
                      backgroundSize: '24px 24px',
                    }}
                  ></div>

                  <div className="relative z-10">
                    <h3 className="text-xl md:text-2xl font-medium text-neutral-900 mb-3 font-twk">
                      Ready to scale with AI?
                    </h3>
                    <p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-6">
                      Let's discuss how we can help transform your business with production-grade
                      AI.
                    </p>
                    <Link
                      href="/contact"
                      className="block w-full bg-gradient-to-r from-neutral-900 to-neutral-800 text-white text-center font-medium py-3.5 px-6 rounded-xl shadow-sm text-sm md:text-base"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Get Started
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </span>
                    </Link>
                    {/* Trust indicator */}
                    <div className="mt-6 pt-6 border-t border-neutral-200/50 flex items-center gap-2 text-neutral-500 text-xs">
                      <svg
                        className="w-4 h-4 text-emerald-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Free consultation · No commitment</span>
                    </div>
                  </div>
                </div>

                {/* Stats Card with Glass Effect */}
                {work.metrics && (
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-neutral-50/50 to-white backdrop-blur-lg border border-neutral-200/60 p-7 shadow-sm">
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-neutral-50/40 pointer-events-none"></div>

                    {/* Mesh pattern */}
                    <div
                      className="absolute inset-0 opacity-[0.015]"
                      style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.15) 1px, transparent 0)`,
                        backgroundSize: '24px 24px',
                      }}
                    ></div>

                    <div className="relative z-10">
                      <div className="grid grid-cols-2 gap-8">
                        {work.metrics.map((metric, index) => (
                          <div
                            key={index}
                            className={`text-left ${index > 0 ? 'border-l border-neutral-200/80 pl-8' : ''}`}
                          >
                            <div className="text-3xl md:text-4xl font-medium text-neutral-900 mb-2">
                              {metric.value}
                            </div>
                            <div className="text-xs text-neutral-500 uppercase tracking-wider font-normal">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate static params for better performance
export async function generateStaticParams() {
  return Object.keys(workData).map((id) => ({
    id,
  }));
}
