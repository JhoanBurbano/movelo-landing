'use client';

import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Benefits from '@/components/sections/Benefits';
import Metrics from '@/components/sections/Metrics';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Benefits />
      <Metrics />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
