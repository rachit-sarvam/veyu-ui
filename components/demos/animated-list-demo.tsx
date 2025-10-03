import { AnimatedList } from '@/components/magicui/animated-list';
import { cn } from '@/lib/utils';

// Updated notifications array with improved copy for an AI agency
const notifications = [
  {
    name: 'AI Automation Launched',
    description:
      'Your custom AI agent is now live, automating complex workflows and saving your team hours every week.',
    icon: '🤖',
    color: '#6366f1',
    time: 'Just now',
  },
  {
    name: 'SEO Optimization Complete',
    description:
      'AI-powered SEO enhancements have been applied. Your site is now optimized for higher search rankings and better visibility.',
    icon: '🚀',
    color: '#10b981',
    time: '2m ago',
  },
  {
    name: 'Deep Research Agent Ready',
    description:
      'A new deep research agent is deployed, providing actionable insights and accelerating your decision-making process.',
    icon: '🔎',
    color: '#f59e42',
    time: '10m ago',
  },
  {
    name: 'Generative UI Delivered',
    description:
      'Your generative UI is live, offering a seamless and intuitive experience for your users across all devices.',
    icon: '✨',
    color: '#f472b6',
    time: '30m ago',
  },
  {
    name: 'AI Training Session Scheduled',
    description:
      'Developer upskilling session is booked. Get ready to empower your team with hands-on AI development skills.',
    icon: '📚',
    color: '#38bdf8',
    time: '1h ago',
  },
  {
    name: 'Multi-Agent System Activated',
    description:
      'Autonomous agents are now working together, streamlining your operations and driving business growth.',
    icon: '🧩',
    color: '#a3e635',
    time: '2h ago',
  },
  {
    name: 'Marketing Campaign Enhanced',
    description:
      'AI-driven marketing and ad strategies are now in place, maximizing your reach and engagement.',
    icon: '📈',
    color: '#fbbf24',
    time: '4h ago',
  },
];

type NotificationItem = (typeof notifications)[number];

const Notification = ({ name, description, icon, color, time }: NotificationItem) => {
  return (
    <figure
      className={cn(
        'relative mx-auto min-h-fit w-full max-w-[400px] cursor-pointer overflow-hidden rounded-2xl p-4',
        // animation styles
        'transition-all duration-200 ease-in-out hover:scale-[103%]',
        // light styles
        'bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]',
        // dark styles
        'transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]'
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div
          className="flex size-10 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: color,
          }}
        >
          <span className="text-lg">{icon}</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center whitespace-pre text-lg font-medium dark:text-white ">
            <span className="text-sm sm:text-lg">{name}</span>
            <span className="mx-1">·</span>
            <span className="text-xs text-gray-500">{time}</span>
          </figcaption>
          <p className="text-sm font-normal dark:text-white/60">{description}</p>
        </div>
      </div>
    </figure>
  );
};

export function AnimatedListDemo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col p-6 overflow-hidden rounded-lg border bg-background md:shadow-xl',
        className
      )}
    >
      <AnimatedList>
        {notifications.map((item, idx) => (
          <Notification {...item} key={idx} />
        ))}
      </AnimatedList>
    </div>
  );
}
