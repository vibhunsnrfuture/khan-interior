'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Modular Interiors',
    description: 'Functional kitchen, wardrobe and storage',
    image: '/home/modular.png',
  },
  {
    title: 'Full Home Interiors',
    description: 'Turnkey interior solutions for your home',
    image: '/home/fullhome.png',
  },
  {
    title: 'Luxury Interiors',
    description: 'Tailored interiors that redefine elegance',
    image: '/home/luxury.png',
  },
  {
    title: 'Renovations',
    description: 'Expert solutions to upgrade your home',
    image: '/home/renovations.png',
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-[#f8fafc] py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] text-transparent bg-clip-text animate-pulse">
          One-stop shop for all things interiors
        </h2>
        <p className="text-[#334155] max-w-2xl mx-auto mb-12">
          Be it end-to-end interiors, renovation or modular solutions, we have it all for your home
          or office. With a wide range of furniture & décor, we have your back from start to finish.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link href="/service" key={index}>
              <div className="cursor-pointer bg-[#ffffff] rounded-2xl border border-[#e5e7eb] hover:shadow-[0_0_20px_#60A5FA55] transition overflow-hidden group">
                <div className="w-full h-56 relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-left">
                  <h3 className="font-semibold text-lg text-[#0f172a] mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#64748b] mb-4">{service.description}</p>
                  <ArrowRight className="w-5 h-5 text-[#1d4ed8] group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
