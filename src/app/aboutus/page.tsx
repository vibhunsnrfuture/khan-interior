'use client';

import Image from 'next/image';
import React from 'react';
import { Star, Users, GraduationCap, LifeBuoy } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-[#0f172a] py-10 px-6 space-y-24">
      {/* About Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 mb-20 px-6">
        <div className="flex-1 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent animate-pulse">
            About Anya Interior Designs
          </h1>
          <p className="mb-6 text-lg leading-relaxed text-[#334155]">
            At <span className="font-semibold">Anya Interior Designs</span>, we believe a house
            becomes a home when it reflects your lifestyle, aspirations, and personality.
            <br /><br />
            Based in <span className="font-semibold">Mumbai, Thane, and Navi Mumbai</span>, we’re a
            full-service interior studio transforming everyday spaces into warm, functional, and
            elegant environments you’ll love to live in.
          </p>
        </div>

        <div className="flex-1 max-w-md w-full animate-fade-in-up">
          <div className="rounded-xl overflow-hidden border-4 border-[#60A5FA] shadow-lg">
            <Image
              src="/tumbnailaboutus.png"
              alt="Anya Interior Designs — Project Showcase"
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
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent animate-pulse">
          Why Choose Anya Interior Designs
        </h2>
        <p className="text-[#334155] mb-10 max-w-3xl text-left animate-fade-in-up">
          Interior design isn’t just about beautifying rooms—it’s about creating environments that
          elevate your lifestyle and make every moment meaningful.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#ffffff] rounded-xl p-6 md:p-10 border border-[#e5e7eb] shadow-xl animate-fade-in-up">
          <div className="flex gap-4">
            <Star className="text-[#1d4ed8]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1">Bespoke Creations</h3>
              <p className="text-[#64748b] text-sm">
                Every home is unique. We tailor layouts, materials, and finishes to your taste and routine.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <GraduationCap className="text-[#1d4ed8]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1">Expert Designers</h3>
              <p className="text-[#64748b] text-sm">
                A seasoned team of interior architects and designers—global sensibilities, local know-how.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Users className="text-[#1d4ed8]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1">Client-Centric Process</h3>
              <p className="text-[#64748b] text-sm">
                From discovery to handover, we keep your comfort, clarity, and timelines at the center.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <LifeBuoy className="text-[#1d4ed8]" size={32} />
            <div>
              <h3 className="text-xl font-semibold mb-1">Aftercare Support</h3>
              <p className="text-[#64748b] text-sm">
                Post-completion assistance to ensure everything continues to look and work perfectly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto text-left px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent animate-pulse">
          Our Journey
        </h2>
        <p className="text-[#334155] mb-10 max-w-3xl text-left animate-fade-in-up">
          What started as a passion has grown into a sought-after studio known for quality,
          reliability, and design that tells your story.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left animate-fade-in-up">
          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">100+ Projects Completed</h3>
            <p className="text-[#64748b] text-sm">
              From cozy apartments to commercial showrooms—transformed with precision and care.
            </p>
          </div>
          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">5+ Years of Craft</h3>
            <p className="text-[#64748b] text-sm">
              Consistent excellence with evolving techniques, materials, and technology.
            </p>
          </div>
          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Trusted by Clients</h3>
            <p className="text-[#64748b] text-sm">
              A large share of work comes from referrals—proof of the trust our clients place in us.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
