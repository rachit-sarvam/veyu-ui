import { Globe } from '@/components/magicui/globe';

export function GlobeDemo() {
  return (
    <div className="relative flex size-full items-center justify-center overflow-visible min-h-[400px]">
      <Globe className="top-0" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.1),transparent)]" />
    </div>
  );
}
