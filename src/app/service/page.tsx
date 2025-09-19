'use client';

import React from 'react';
import Image from 'next/image';

export default function ServicePage() {
  return (
    <main className="bg-[#f8fafc] text-[#0f172a] min-h-screen pt-14 px-4 space-y-24">
      {/* --------------------- Page Header --------------------- */}
      <section className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] text-transparent bg-clip-text animate-pulse">
          Services by Anya Interior Design
        </h1>
        <p className="text-[#64748b] text-lg">
          At Anya Interior Design, we create thoughtful, functional and elegant spaces tailored to your lifestyle and budget.
        </p>
      </section>

      {/* --------------------- Services Grid --------------------- */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {[
          {
            icon: '/service/service1.png',
            title: 'Residential Interiors',
            desc: 'End-to-end home interiors—from space planning to styling—crafted around the way you live.',
            points: ['Living Room Concepts', 'Bedroom Suites', 'Kitchen & Dining', 'Bathroom Upgrades'],
          },
          {
            icon: '/service/service2.png',
            title: 'Commercial Interiors',
            desc: 'Purpose-built work and retail environments that boost productivity and brand perception.',
            points: ['Offices & Studios', 'Retail & Showrooms', 'Restaurants & Cafés', 'Hospitality Spaces'],
          },
          {
            icon: '/service/service3.png',
            title: 'Design Consultation',
            desc: 'Clear, expert guidance to help you decide layouts, materials, colors and budgets with confidence.',
            points: ['Layout & Planning', 'Material & Finish Boards', 'Color & Lighting Strategy', 'Budget & Phasing'],
          },
          {
            icon: '/service/service4.png',
            title: 'Custom Furniture & Joinery',
            desc: 'Bespoke pieces engineered for your exact space, aesthetics and storage needs.',
            points: ['Wardrobes & Storages', 'TV & Wall Units', 'Modular & Built-ins', 'Statement Furniture'],
          },
          {
            icon: '/service/service5.png',
            title: 'Styling & Staging',
            desc: 'Photo-ready styling that ties everything together—perfect for move-ins or listings.',
            points: ['Home Staging', 'Décor & Accessories', 'Soft Furnishings', 'Final Layering'],
          },
          {
            icon: '/service/service6.png',
            title: 'Home Repair & Maintenance',
            desc: 'Quick, reliable fixes handled by vetted professionals—so your home stays in perfect shape.',
            points: ['Electrical & Lighting', 'Plumbing & Leak Repair', 'Painting & Touch-ups', 'Carpentry & Hardware'],
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-6 shadow-lg hover:scale-105 transition duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image src={item.icon} alt={item.title} width={40} height={40} />
              <h3 className="text-xl font-semibold">{item.title}</h3>
            </div>
            <p className="text-sm text-[#64748b] mb-3">{item.desc}</p>
            <ul className="text-sm text-[#475569] list-disc ml-5 space-y-1">
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* --------------------- Interior Design Process --------------------- */}
      <section className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl px-6 py-12 max-w-7xl mx-auto text-[#0f172a]">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent animate-pulse">
          The Anya Process
        </h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            {
              title: '1. Discovery',
              desc: 'We understand your lifestyle, priorities and budget in a focused kickoff.',
              icon: '/service/consalting.png',
            },
            {
              title: '2. Concept & Planning',
              desc: 'Moodboards, layouts and 3D directions—so you can visualize the design before build.',
              icon: '/service/planing.png',
            },
            {
              title: '3. Execution',
              desc: 'Civil, electrical, carpentry and finishes managed to spec with rigorous quality checks.',
              icon: '/service/execution.png',
            },
            {
              title: '4. Handover & Aftercare',
              desc: 'A clean handover with documentation—and responsive support post-move-in.',
              icon: '/service/support.png',
            },
          ].map((step, index) => (
            <div key={index} className="flex flex-col items-center hover:scale-105 transition">
              <Image src={step.icon} alt={step.title} width={60} height={60} className="mb-4" />
              <h3 className="text-xl font-semibold text-[#1d4ed8] mb-2">{step.title}</h3>
              <p className="text-sm text-[#64748b]">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --------------------- What Makes Us Unique --------------------- */}
      <section className="max-w-7xl mx-auto text-[#0f172a] px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent animate-pulse">
          What Makes Anya Interior Design Unique?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Transparent Pricing',
              desc: 'No hidden costs—clear BOQs and timelines so you always know what you’re paying for.',
              icon: '/service/luxury.png',
            },
            {
              title: 'On-Time Delivery',
              desc: 'Tight project management and milestone tracking to finish when we promise.',
              icon: '/service/ontime.png',
            },
            {
              title: 'Sustainable Choices',
              desc: 'Low-VOC paints, responsible materials and long-life hardware wherever possible.',
              icon: '/service/sustainable.png',
            },
          ].map((usp, index) => (
            <div
              key={index}
              className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-6 text-center hover:scale-105 transition"
            >
              <Image src={usp.icon} alt={usp.title} width={50} height={50} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#1d4ed8] mb-2">{usp.title}</h3>
              <p className="text-sm text-[#64748b]">{usp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --------------------- Spacer for Footer/CTA --------------------- */}
      <div className="h-2" />
    </main>
  );
}
