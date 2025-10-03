import Image from 'next/image';
import { Cover } from '../ui/accertinity/cover';

export function WhyUs() {
  return (
    <div id="why-us" className="mx-auto max-w-9xl px-4 text-center pb-8">
      <h2 className="text-3xl font-medium font-twk md:text-4xl lg:text-5xl">
        <Cover>Automate, Scale, Fast</Cover>
      </h2>
      <p className="mt-4 text-lg text-foreground max-w-3xl mx-auto">
        Deploy AI agents to streamline your operations, cut delays, and get more done—quickly and
        precisely. Build scalable AI systems that grow with your business.
      </p>

      <div className="flex justify-center px-0 md:px-8 py-8 w-full max-w-6xl mx-auto">
        <Image
          src="https://framerusercontent.com/images/VXzCcZpZqqUa1PgeT9Foh0NRaM.png?scale-down-to=2048&width=3000&height=1152"
          alt="Why Us"
          className="w-full h-auto rounded-lg md:rounded-xl"
          width={3000}
          height={1152}
          priority
        />
      </div>
    </div>
  );
}
