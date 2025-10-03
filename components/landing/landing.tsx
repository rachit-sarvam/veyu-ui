'use client';

import Image from 'next/image';
import { FlickeringGrid } from '../magicui/flickering-grid';
import { Hero } from './hero';

import { AboutUs } from './AboutUs';
import { WhatWeDo } from './whatwedo';
import Whatwehavedone from './Whatwehavedone';
import { WhyUs } from './WhyUs';

const companies = [
  {
    src: 'https://cdn.prod.website-files.com/62e8d2ea218fb7676b6892a6/6709ec21e350fc786727318b_newton-school-logo.svg',
    alt: 'Newton School',
    width: 150,
    height: 50,
  },
  {
    src: 'https://chemstack.ai/assets/MstackMainLogo-Bpe5p8I9.svg',
    alt: 'Mstack Chemicals',
    width: 120,
    height: 40,
  },
  {
    src: 'https://cdn.prod.website-files.com/66a90e7788df6d0dc5ef83dd/68a41915d9a9c63069a06277_sarvam-new-wordmark-grey.png',
    alt: 'Sarvam',
    width: 100,
    height: 40,
  },
  {
    src: '/assets/carboncraft.webp',
    alt: 'CarbonCraft',
    width: 120,
    height: 40,
  },
  {
    src: 'https://cdn.prod.website-files.com/624eb8b8eb3aed6e1e68a7d2/67bec48d648677a1ce18fe55_logo%20(2).svg',
    alt: 'Phyllo',
    width: 100,
    height: 40,
  },
];

export function Landing() {
  return (
    <div className="relative min-h-screen">
      <div className="h-full">
        <div className="absolute inset-0">
          <FlickeringGrid
            className="absolute inset-0 z-0 h-[90vh] w-[100vw] [mask-image:radial-gradient(600px_circle_at_center,white,transparent)]"
            squareSize={4}
            gridGap={7}
            color="#323232"
            maxOpacity={0.2}
            flickerChance={0.3}
          />
        </div>
        <Hero />

        <div className="flex flex-row flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-16 px-3">
          {companies.map((company, idx) => (
            <div key={idx} className="flex items-center justify-center w-[120px] h-[40px]">
              <Image
                src={company.src}
                alt={company.alt}
                width={company.width}
                height={company.height}
                style={{ objectFit: 'contain', maxHeight: company.height, maxWidth: company.width }}
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-12">
        <AboutUs />
        <WhatWeDo />

        <Whatwehavedone />

        <WhyUs />
      </div>
    </div>
  );
}
