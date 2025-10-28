'use client';

import React from 'react';
import Image from 'next/image';

export default function ServicePage() {
  return (
    <main className="bg-gradient-to-b from-[#0b0b0b] to-[#1a1a1a] text-white min-h-screen pt-14 px-4 space-y-24">
      {/* --------------------- Page Header --------------------- */}
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-[#d4af37] text-transparent bg-clip-text animate-pulse">
          Services by Khan Interior Designs
        </h1>
        <p className="text-slate-300 text-lg">
          At <span className="text-[#d4af37] font-semibold">Khan Interior Designs</span>, we blend creativity with craftsmanship — transforming spaces into timeless, functional, and elegant experiences.
        </p>
      </section>

      {/* --------------------- Services Grid --------------------- */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {[
          {
            icon: '/service/service1.png',
            title: 'Residential Interiors',
            desc: 'Luxury home interiors designed with balance, warmth, and individuality — blending aesthetics with everyday comfort.',
            points: ['Living Room Concepts', 'Master Suites', 'Kitchen & Dining', 'Bathroom Styling'],
          },
          {
            icon: '/service/service2.png',
            title: 'Commercial Interiors',
            desc: 'Spaces that inspire productivity and reflect brand identity — tailored for business excellence.',
            points: ['Corporate Offices', 'Retail & Showrooms', 'Hospitality Design', 'Café Concepts'],
          },
          {
            icon: '/service/service3.png',
            title: 'Design Consultation',
            desc: 'Professional guidance on layout, material, and concept — helping you make confident design decisions.',
            points: ['Space Planning', 'Material Selection', 'Lighting & Color Strategy', 'Budget Consultation'],
          },
          {
            icon: '/service/service4.png',
            title: 'Custom Furniture & Joinery',
            desc: 'Bespoke furniture crafted with precision — built to fit your space and your story.',
            points: ['Wardrobes & Storage', 'Entertainment Units', 'Built-in Joinery', 'Signature Furniture'],
          },
          {
            icon: '/service/service5.png',
            title: 'Styling & Décor',
            desc: 'Finishing touches that bring harmony and life to your interiors — subtle yet statement-making.',
            points: ['Home Staging', 'Décor & Accessories', 'Soft Furnishings', 'Artwork & Layering'],
          },
          {
            icon: '/service/service6.png',
            title: 'Home Repair & Maintenance',
            desc: 'Expert maintenance and renovation services that preserve the beauty and integrity of your space.',
            points: ['Electrical & Lighting', 'Plumbing & Repairs', 'Painting & Restoration', 'Carpentry & Fixtures'],
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#111111]/90 border border-[#d4af37]/40 rounded-xl p-6 shadow-[0_0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_25px_#d4af3744] hover:scale-105 transition duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image src={item.icon} alt={item.title} width={40} height={40} />
              <h3 className="text-xl font-semibold text-[#d4af37]">{item.title}</h3>
            </div>
            <p className="text-sm text-slate-300 mb-3">{item.desc}</p>
            <ul className="text-sm text-slate-400 list-disc ml-5 space-y-1">
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* --------------------- Interior Design Process --------------------- */}
      <section className="bg-[#111111]/90 border border-[#d4af37]/40 rounded-xl px-6 py-12 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent animate-pulse text-center">
          The Khan Interior Process
        </h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            {
              title: '1. Discovery',
              desc: 'We understand your taste, lifestyle, and goals to form the foundation of your project.',
              icon: '/service/consalting.png',
            },
            {
              title: '2. Concept & Planning',
              desc: 'Moodboards, 3D renders, and layouts crafted to align with your vision and functionality.',
              icon: '/service/planing.png',
            },
            {
              title: '3. Execution',
              desc: 'End-to-end management of materials, finishes, and quality craftsmanship at every stage.',
              icon: '/service/execution.png',
            },
            {
              title: '4. Handover & Support',
              desc: 'Seamless delivery with transparent documentation and post-project assistance.',
              icon: '/service/support.png',
            },
          ].map((step, index) => (
            <div key={index} className="flex flex-col items-center hover:scale-105 transition">
              <Image src={step.icon} alt={step.title} width={60} height={60} className="mb-4" />
              <h3 className="text-xl font-semibold text-[#d4af37] mb-2">{step.title}</h3>
              <p className="text-sm text-slate-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --------------------- What Makes Us Unique --------------------- */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent animate-pulse text-center">
          Why Choose Khan Interior Designs
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Transparent Process',
              desc: 'Every quote and timeline is shared upfront — clarity from start to finish.',
              icon: '/service/luxury.png',
            },
            {
              title: 'Timely Execution',
              desc: 'A disciplined workflow with checkpoints ensures delivery that respects your time.',
              icon: '/service/ontime.png',
            },
            {
              title: 'Sustainable Design',
              desc: 'We prioritize responsible materials and long-lasting solutions for modern living.',
              icon: '/service/sustainable.png',
            },
          ].map((usp, index) => (
            <div
              key={index}
              className="bg-[#111111]/90 border border-[#d4af37]/40 rounded-xl p-6 text-center hover:shadow-[0_0_20px_#d4af3733] hover:scale-105 transition"
            >
              <Image src={usp.icon} alt={usp.title} width={50} height={50} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#d4af37] mb-2">{usp.title}</h3>
              <p className="text-sm text-slate-300">{usp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-4" />
    </main>
  );
}
