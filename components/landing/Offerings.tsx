import { cn } from '@/lib/utils';
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from '@tabler/icons-react';

const features = [
  {
    title: 'Custom AI solutions & data platforms',
    description: 'We build AI systems and data platforms that drive real business results.',
    icon: <IconTerminal2 />,
  },
  {
    title: 'Strategic roadmaps & guidance',
    description: 'Get clear, actionable AI strategies focused on ROI and real impact.',
    icon: <IconEaseInOut />,
  },
  {
    title: 'Developer training & acceleration programs',
    description: 'Hands-on AI training for teams and solo developers to build real-world skills.',
    icon: <IconCurrencyDollar />,
  },
  {
    title: 'Full stack software development',
    description: 'End-to-end web and mobile app development tailored to your needs.',
    icon: <IconCloud />,
  },
  {
    title: 'AI Agents',
    description: 'We create advanced AI agents to boost efficiency and decision-making.',
    icon: <IconRouteAltLeft />,
  },
  {
    title: 'Marketing & Ads',
    description: 'Grow your brand with data-driven marketing and targeted ads.',
    icon: <IconHelp />,
  },
  {
    title: 'AI Automation',
    description: 'Automate business processes with AI, including voice and research agents.',
    icon: <IconAdjustmentsBolt />,
  },
  {
    title: 'UI/UX, SEO and AI SEO',
    description: 'Enhance your digital presence with UI/UX and advanced SEO strategies.',
    icon: <IconHeart />,
  },
];

export function Offerings() {
  return (
    <>
      {/* Mobile Cards - Hidden on md and above */}
      <div className="md:hidden">
        <MobileOfferings />
      </div>

      {/* Desktop Grid - Hidden on mobile */}
      <div className="hidden md:block">
        <DesktopOfferings />
      </div>
    </>
  );
}

// Mobile Card Component
function MobileOfferings() {
  return (
    <div className="relative z-10 py-8 max-w-7xl mx-auto px-4 gap-3 grid grid-cols-1">
      {features.map((feature, index) => (
        <MobileFeatureCard key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const MobileFeatureCard = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div className="flex flex-col relative group/feature active:scale-[0.97] hover:scale-[1.02] transition-transform duration-300 ease-out">
      {/* Content container with enhanced depth */}
      <div
        className={cn(
          'relative overflow-hidden',
          'p-6',
          'bg-background',
          'rounded-[24px]',
          'shadow-[0_2px_20px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_20px_-4px_rgba(0,0,0,0.3)]',
          'group-hover/feature:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.12)] dark:group-hover/feature:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.5)]',
          'group-hover/feature:-translate-y-1',
          'transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
          'before:absolute before:inset-0 before:rounded-[24px]',
          'before:bg-gradient-to-br before:from-foreground/[0.02] before:to-transparent before:opacity-100',
          'group-hover/feature:before:opacity-0 before:transition-opacity before:duration-500'
        )}
      >
        {/* Animated gradient border effect */}
        <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500 ease-out">
          <div className="absolute inset-[0] rounded-[24px] bg-gradient-to-br from-foreground/[0.08] via-foreground/[0.03] to-transparent animate-pulse" />
        </div>

        {/* Inner glow on hover */}
        <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover/feature:opacity-100 transition-opacity duration-700 ease-out">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] dark:from-white/[0.02] via-transparent to-transparent" />
        </div>

        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 rounded-[24px] overflow-hidden">
          <div className="absolute inset-0 -translate-x-full group-hover/feature:translate-x-full transition-transform duration-1000 ease-out">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-12" />
          </div>
        </div>

        {/* Icon and Title Row */}
        <div className="flex items-start gap-4 mb-3 relative z-10">
          {/* Icon with backdrop */}
          <div className="shrink-0">
            <div className="relative group-hover/feature:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
              {/* Icon backdrop circle */}
              <div className="absolute inset-0 w-10 h-10 -translate-x-1 -translate-y-1 rounded-full bg-foreground/[0.04] group-hover/feature:bg-foreground/[0.08] group-hover/feature:scale-125 transition-all duration-500 ease-out" />
              <div className="relative text-foreground/70 group-hover/feature:text-foreground transition-colors duration-300 group-hover/feature:rotate-6">
                <div className="w-8 h-8 flex items-center justify-center">{icon}</div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="flex-1">
            <h3 className="text-base font-semibold text-primary font-twk leading-[1.3] tracking-tight group-hover/feature:text-primary/90 group-hover/feature:translate-x-1 transition-all duration-300 ease-out">
              {title}
            </h3>
            {/* Animated accent line */}
            <div className="mt-2.5 flex items-center gap-1 overflow-hidden">
              <div className="h-[2px] w-0 bg-gradient-to-r from-foreground/40 via-foreground/20 to-transparent group-hover/feature:w-12 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] rounded-full" />
              <div className="h-[2px] w-0 bg-gradient-to-r from-foreground/20 to-transparent group-hover/feature:w-4 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-75 rounded-full" />
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-foreground/60 font-grotesk leading-[1.65] max-w-xs relative z-10 group-hover/feature:text-foreground/75 transition-all duration-300 group-hover/feature:translate-x-0.5">
          {description}
        </p>

        {/* Subtle corner accent */}
        <div className="absolute bottom-0 right-0 w-32 h-32 opacity-[0.015] group-hover/feature:opacity-[0.03] transition-all duration-700 pointer-events-none group-hover/feature:scale-110 origin-bottom-right">
          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-foreground to-transparent rounded-tl-full" />
        </div>

        {/* Sparkle effect on hover */}
        <div className="absolute top-6 right-6 w-1 h-1 rounded-full bg-foreground/40 opacity-0 group-hover/feature:opacity-100 transition-all duration-500 delay-100 group-hover/feature:scale-150" />
        <div className="absolute top-8 right-8 w-0.5 h-0.5 rounded-full bg-foreground/30 opacity-0 group-hover/feature:opacity-100 transition-all duration-500 delay-200 group-hover/feature:scale-150" />
        <div className="absolute top-4 right-10 w-0.5 h-0.5 rounded-full bg-foreground/25 opacity-0 group-hover/feature:opacity-100 transition-all duration-500 delay-300 group-hover/feature:scale-150" />
      </div>
    </div>
  );
};

// Desktop Grid Component
function DesktopOfferings() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <DesktopFeature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const DesktopFeature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        'flex flex-col lg:border-r py-10 relative group/feature dark:border-neutral-800',
        (index === 0 || index === 4) && 'lg:border-l dark:border-neutral-800',
        index < 4 && 'lg:border-b dark:border-neutral-800'
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-foreground font-twk">{icon}</div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-primary font-twk">
          {title}
        </span>
      </div>
      <p className="text-sm text-foreground font-grotesk max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};
