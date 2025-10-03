import { ArrowRightIcon } from '@radix-ui/react-icons';
import { ComponentPropsWithoutRef, ReactNode } from 'react';

import { Button } from '@/components/ui/forms/button';
import { cn } from '@/lib/utils';

interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps {
  name: string;
  className?: string;
  background: ReactNode;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: string;
  href: string;
  cta: string;
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        'grid max-w-7xl mx-auto auto-rows-[28rem] grid-cols-3 gap-4 lg:grid-cols-4',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      'group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl bg-transparent',
      className
    )}
  >
    <div>{background}</div>
    <div className="relative z-10 p-4">
      <div className="pointer-events-none z-20 flex transform-gpu flex-col gap-1 transition-all duration-300 lg:group-hover:-translate-y-2">
        <Icon className="h-8 w-8 origin-left transform-gpu text-primary dark:text-foreground transition-all duration-300 ease-in-out group-hover:scale-75" />
        <h3 className="text-base font-semibold text-primary dark:text-foreground font-twk">
          {name}
        </h3>
        <p className="max-w-xs text-xs text-foreground">{description}</p>
      </div>
      <div
        className={cn(
          'lg:hidden pointer-events-none z-20 flex w-full translate-y-0 transform-gpu flex-row items-center transition-all duration-300 group-hover:translate-y-2 group-hover:opacity-100'
        )}
      >
        <Button variant="link" asChild size="sm" className="pointer-events-auto p-0">
          <a href={href}>
            {cta}
            <ArrowRightIcon className="ms-2 h-3 w-3 rtl:rotate-180" />
          </a>
        </Button>
      </div>
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/[.03] group-hover:dark:bg-neutral-800/10" />
  </div>
);

export { BentoCard, BentoGrid };
