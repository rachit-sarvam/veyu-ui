import { OrbitingCircles } from '@/components/magicui/orbiting-circles';
import { Icons } from '@/lib/constants';

export function OrbitingCirclesDemo() {
  return (
    <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden">
      <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300 bg-clip-text text-center text-6xl font-semibold leading-none text-transparent dark:from-white dark:to-black">
        AI
      </span>

      {/* Inner Circles */}
      <OrbitingCircles
        className="size-[40px] border-none bg-transparent"
        duration={20}
        delay={0}
        radius={80}
        iconSize={24}
      >
        <Icons.whatsapp />
      </OrbitingCircles>
      <OrbitingCircles
        className="size-[40px] border-none bg-transparent"
        duration={20}
        delay={10}
        radius={80}
        iconSize={24}
      >
        <Icons.notion />
      </OrbitingCircles>

      {/* Medium Circles */}
      <OrbitingCircles
        className="size-[45px] border-none bg-transparent"
        duration={25}
        delay={5}
        radius={130}
        reverse
        iconSize={28}
      >
        <Icons.openai />
      </OrbitingCircles>

      {/* Outer Circles (reverse) */}
      <OrbitingCircles
        className="size-[50px] border-none bg-transparent"
        duration={30}
        radius={180}
        reverse
        iconSize={32}
      >
        <Icons.googleDrive />
      </OrbitingCircles>
      <OrbitingCircles
        className="size-[50px] border-none bg-transparent"
        duration={30}
        delay={15}
        radius={180}
        reverse
        iconSize={32}
      >
        <Icons.gitHub />
      </OrbitingCircles>
    </div>
  );
}
