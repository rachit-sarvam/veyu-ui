'use client';

import { Cover } from '../ui/accertinity/cover';
import { Offerings } from './Offerings';

export function WhatWeDo() {
  return (
    <section id="services" className="space-y-2 md:space-y-8 services">
      <div className="mx-auto max-w-9xl w-full px-4 text-center">
        <h2 className="text-3xl font-medium font-twk md:text-4xl lg:text-5xl">
          <Cover>What We Do</Cover>
        </h2>
        <p className="mt-4 text-lg text-foreground max-w-3xl mx-auto">
          Comprehensive AI solutions and development services tailored to transform your business
          and business.
        </p>
      </div>
      <Offerings />
    </section>
  );
}
