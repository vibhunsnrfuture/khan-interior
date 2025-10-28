'use client';

import Image from 'next/image';
import React from 'react';
import { Star, Users, GraduationCap, LifeBuoy } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0b0b0b] to-[#1a1a1a] text-white py-10 px-6 space-y-24">
      {/* About Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 mb-20 px-6">
        <div className="flex-1 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent animate-pulse">
            About Khan Interior Designs
          </h1>
          <p className="mb-6 text-lg leading-relaxed text-slate-300">
            At <span className="font-semibold text-[#d4af37]">Khan Interior Designs</span>, we
            believe a home should not just look beautiful — it should feel personal, functional, and
            timeless.
            <br />
            <br />
            Based in <span className="font-semibold text-[#d4af37]">Noida, Delhi NCR</span>, we are
            a full-service interior studio transforming everyday spaces into warm, elegant, and
            luxurious environments tailored to your lifestyle and aspirations.
          </p>
        </div>

        <div className="flex-1 max-w-md w-full animate-fade-in-up">
          <div className="rounded-xl overflow-hidden border-4 border-[#d4af37] shadow-lg hover:shadow-[0_0_30px_#d4af3766] transition">
            <Image
              src="/tumbnailaboutus.png"
              alt="Khan Interior Designs — Project Showcase"
              width={500}
              height={300}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto text-left px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent animate-pulse">
          Why Choose Khan Interior Designs
        </h2>
        <p className="text-slate-300 mb-10 max-w-3xl text-left animate-fade-in-up">
          Interior design is more than aesthetics — it’s about creating experiences, emotions, and
          comfort through thoughtful design and craftsmanship.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#111111]/80 rounded-xl p-6 md:p-10 border border-[#d4af37]/40 shadow-xl animate-fade-in-up">
          <div className="flex gap-4">
            <Star className="text-[#d4af37]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1 text-[#d4af37]">Bespoke Creations</h3>
              <p className="text-slate-300 text-sm">
                Every project is custom-designed — from layouts to finishes — to suit your vision,
                preferences, and lifestyle.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <GraduationCap className="text-[#d4af37]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1 text-[#d4af37]">Expert Designers</h3>
              <p className="text-slate-300 text-sm">
                Our team combines creative artistry with technical precision to deliver timeless,
                luxurious interiors.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Users className="text-[#d4af37]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1 text-[#d4af37]">Client-Centric Approach</h3>
              <p className="text-slate-300 text-sm">
                From initial consultation to completion, we prioritize transparency, comfort, and
                your satisfaction.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <LifeBuoy className="text-[#d4af37]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1 text-[#d4af37]">Aftercare Support</h3>
              <p className="text-slate-300 text-sm">
                Our relationship doesn’t end at project delivery — we offer maintenance and styling
                support for lasting beauty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto text-left px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent animate-pulse">
          Our Journey
        </h2>
        <p className="text-slate-300 mb-10 max-w-3xl text-left animate-fade-in-up">
          What began as a small design studio has evolved into a trusted name in modern luxury
          interiors — crafting spaces that inspire and endure.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left animate-fade-in-up">
          <div className="bg-[#111111]/80 border border-[#d4af37]/40 rounded-xl p-6 shadow-lg hover:shadow-[0_0_25px_#d4af3766] transition">
            <h3 className="text-xl font-semibold mb-2 text-[#d4af37]">
              150+ Projects Completed
            </h3>
            <p className="text-slate-300 text-sm">
              From premium residences to boutique offices — every design reflects excellence and
              personality.
            </p>
          </div>

          <div className="bg-[#111111]/80 border border-[#d4af37]/40 rounded-xl p-6 shadow-lg hover:shadow-[0_0_25px_#d4af3766] transition">
            <h3 className="text-xl font-semibold mb-2 text-[#d4af37]">7+ Years of Experience</h3>
            <p className="text-slate-300 text-sm">
              Delivering elegant interiors with craftsmanship, innovation, and an eye for detail.
            </p>
          </div>

          <div className="bg-[#111111]/80 border border-[#d4af37]/40 rounded-xl p-6 shadow-lg hover:shadow-[0_0_25px_#d4af3766] transition">
            <h3 className="text-xl font-semibold mb-2 text-[#d4af37]">Trusted by Clients</h3>
            <p className="text-slate-300 text-sm">
              Our success is built on word-of-mouth and lasting client relationships grounded in
              trust and quality.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
