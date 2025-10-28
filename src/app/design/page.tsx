'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';

export default function DesignPage() {
  const sections = [
    { title: 'Kitchen', subtitle: '500+ Designs', image: '/design/kitchendesign.png' },
    { title: 'Living room', subtitle: '500+ Designs', image: '/design/livingroom.png' },
    { title: 'Master Bedroom', subtitle: '500+ Designs', image: '/design/bedroom.png' },
    { title: 'Wardrobe', subtitle: '500+ Designs', image: '/design/wardrore.png' },
    { title: 'Dining Room', subtitle: '500+ Designs', image: '/design/dining.png' },
    { title: "Kid's Bedroom", subtitle: '500+ Designs', image: '/design/kid room.png' },
    { title: 'Bathroom', subtitle: '500+ Designs', image: '/design/bathroom.png' },
    { title: 'Balcony', subtitle: '500+ Designs', image: '/design/balcony.png' },
    { title: 'Pooja Room', subtitle: '500+ Designs', image: '/design/poojaroom.png' },
  ];

  // Gallery Photos (expanded to 25)
  const galleryPhotos = [
    '/photo/1.jpg','/photo/2.jpg','/photo/3.jpg','/photo/4.jpg','/photo/5.jpg',
    '/photo/6.jpg','/photo/7.jpg','/photo/8.jpg','/photo/9.jpg','/photo/10.jpg',
    '/photo/11.jpg','/photo/12.jpg','/photo/13.jpg','/photo/14.jpg','/photo/15.jpg',
    '/photo/16.jpg','/photo/17.jpg','/photo/18.jpg','/photo/19.jpg','/photo/20.jpg',
    '/photo/21.jpg','/photo/22.jpg','/photo/23.jpg','/photo/24.jpg','/photo/25.jpg',
  ];

  // Videos (4 items, muted)
  const galleryVideos = [
    { src: '/video/1.mp4', poster: '/photo/16.jpg' },
    { src: '/video/2.mp4', poster: '/photo/20.jpg' },
    { src: '/video/3.mp4', poster: '/photo/22.jpg' },
    { src: '/video/4.mp4', poster: '/photo/14.jpg' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-show');
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-gradient-to-b from-[#0b0b0b] to-[#1a1a1a] w-full px-4 md:px-10 py-12 pt-12 text-white">
      {/* Heading */}
      <div className="mb-10 text-left">
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-white to-[#d4af37] bg-clip-text border-l-4 border-[#d4af37] pl-4 inline-block">
          Khan Interior Designs — Home Interiors
        </h2>
        <p className="mt-4 text-slate-300 max-w-3xl text-base md:text-lg text-left">
          Curated concepts crafted for modern Indian homes. Explore timeless styles, smart storage,
          and premium finishes — designed to elevate daily living with quiet luxury.
        </p>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sections.map((item, index) => (
          <Link href="/contactus" key={index}>
            <div
              className="fade-up opacity-0 translate-y-6 transition-all duration-700 ease-out group bg-[#111111]/80 border border-[#d4af37]/40 rounded-xl overflow-hidden shadow-[0_0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_28px_#d4af3744] hover:scale-[1.02] transform cursor-pointer"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="w-full h-56 relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-[#d4af37]">{item.subtitle}</p>
              </div>
              <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-[#d4af37]/60 transition-colors duration-500" />
            </div>
          </Link>
        ))}
      </div>

      {/* --- Turnkey Interior Solutions --- */}
      <section className="mt-24 bg-[#111111]/80 rounded-xl p-8 border border-[#d4af37]/40">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent">
            Turnkey Interior Solutions
          </h2>
        <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
            From concept to handover — layouts, 3D visuals, sourcing, execution, and styling.
            Relax while we deliver on time, with craftsmanship and care.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {['/design/turnkey1.png', '/design/turnkey2.png', '/design/turnkey3.png'].map((img, i) => (
            <Link href="/contactus" key={i}>
              <div
                className="relative h-64 rounded-xl overflow-hidden cursor-pointer fade-up opacity-0 translate-y-6 transition-all duration-700"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Image src={img} alt={`Turnkey ${i + 1}`} fill className="object-cover" />
                <div className="absolute inset-0 border border-[#d4af37]/40 rounded-xl" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- Style Inspiration --- */}
      <section className="mt-24 bg-[#111111]/80 rounded-xl p-8 border border-[#d4af37]/40">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent">
            Style Inspiration
          </h2>
          <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
            Scandinavian calm, urban industrial, ethnic fusion, or nature-forward — explore palettes
            and layouts curated by our designers for real, livable spaces.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {['/design/style1.png', '/design/style2.png', '/design/style3.png', '/design/style4.png'].map(
            (img, i) => (
              <Link href="/contactus" key={i}>
                <div
                  className="relative h-64 rounded-xl overflow-hidden cursor-pointer fade-up opacity-0 translate-y-6 transition-all duration-700"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <Image src={img} alt={`Style ${i + 1}`} fill className="object-cover" />
                  <div className="absolute inset-0 border border-[#d4af37]/40 rounded-xl" />
                </div>
              </Link>
            )
          )}
        </div>
      </section>

      {/* --- Our Work — Photo Gallery (25 photos) --- */}
      <section className="mt-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent">
            Our Work — Photo Gallery
          </h3>
          <Link
            href="/ourwork"
            className="text-sm px-4 py-2 rounded-full border border-[#d4af37]/50 text-white hover:bg-[#d4af37] hover:text-black transition"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {galleryPhotos.map((src, i) => (
            <figure
              key={src}
              className="fade-up opacity-0 translate-y-6 transition-all duration-700 ease-out relative pb-[66%] rounded-xl overflow-hidden bg-[#0f0f0f] border border-[#d4af37]/30"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <Image
                src={src}
                alt={`Work photo ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
                loading={i < 8 ? 'eager' : 'lazy'}
              />
              <figcaption className="absolute left-2 bottom-2 text-[11px] px-2 py-0.5 rounded bg-black/60 backdrop-blur border border-[#d4af37]/40 text-slate-200">
                Photo
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* --- Our Work — Video Gallery (4 videos, muted) --- */}
      <section className="mt-16">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-[#d4af37] bg-clip-text text-transparent">
            Our Work — Video Gallery
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {galleryVideos.map((v, i) => (
            <figure
              key={v.src}
              className="fade-up opacity-0 translate-y-6 transition-all duration-700 ease-out relative pb-[56.25%] rounded-xl overflow-hidden bg-[#0f0f0f] border border-[#d4af37]/30"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={v.src}
                poster={v.poster}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              />
              <figcaption className="absolute left-2 bottom-2 text-[11px] px-2 py-0.5 rounded bg-black/60 backdrop-blur border border-[#d4af37]/40 text-slate-200">
                Video (Muted)
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Animation Styling */}
      <style jsx>{`
        .fade-up { will-change: transform, opacity; }
        .animate-show { opacity: 1 !important; transform: translateY(0) !important; }
      `}</style>
    </main>
  );
}
