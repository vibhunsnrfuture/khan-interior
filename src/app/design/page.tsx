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

  // 👉 Gallery media (replace with your real files)
  const galleryPhotos = [
    '/photos/1.jpg',
    '/photos/2.jpg',
    '/photos/3.jpg',
    '/photos/4.jpg',
    '/photos/5.jpg',
    '/photos/6.jpg',
    '/photos/7.jpg',
    '/photos/8.jpg',
  ];

  const galleryVideos = [
    '/photos/1.mp4',
    '/photos/2.mp4',
    '/photos/3.mp4',
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('animate-show');
        });
      },
      { threshold: 0.15 }
    );
    const elements = document.querySelectorAll('.fade-up');
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-[#f8fafc] w-full px-4 md:px-10 py-12 pt-12">
      {/* Heading */}
      <div className="mb-10 text-left">
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text border-l-4 border-[#1d4ed8] pl-4 inline-block">
          Home Interior Design
        </h2>
        <p className="mt-4 text-[#334155] max-w-3xl text-base md:text-lg text-left">
          We bring you carefully-curated interior design ideas, to give your home a brand new look.
          Explore exclusive interior designs and trends that are every bit inspirational as they are
          practical. Our team of experts makes it easy to transform your space beautifully.
        </p>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sections.map((item, index) => (
          <Link href="/contactus" key={index}>
            <div
              className={`fade-up opacity-0 translate-y-6 transition-all duration-700 ease-out delay-[${index * 100}ms] bg-[#ffffff] border border-[#e5e7eb] rounded-xl overflow-hidden shadow-md hover:shadow-[0_0_30px_#60A5FA88] hover:scale-[1.03] hover:-rotate-1 transform cursor-pointer`}
            >
              <div className="w-full h-56 relative group overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-xl font-bold text-[#0f172a] mb-1">{item.title}</h3>
                <p className="text-sm text-[#1d4ed8]">{item.subtitle}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* --- Section 2: Turnkey Interior Solutions --- */}
      <section className="mt-24 bg-[#ffffff] rounded-xl p-8 border border-[#e5e7eb]">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent">
            Turnkey Interior Solutions
          </h2>
          <p className="text-[#64748b] mt-4 max-w-2xl mx-auto">
            We offer end-to-end design and execution services — including layout planning, 3D
            visualization, sourcing, installation, and final styling. Leave everything to us.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {['/design/turnkey1.png', '/design/turnkey2.png', '/design/turnkey3.png'].map((img, i) => (
            <Link href="/contactus" key={i}>
              <div className="relative h-64 rounded-xl overflow-hidden cursor-pointer">
                <Image src={img} alt={`Turnkey ${i}`} fill className="object-cover" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- Section 3: Style Inspiration --- */}
      <section className="mt-24 bg-[#ffffff] rounded-xl p-8 border border-[#e5e7eb]">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent">
            Style Inspiration
          </h2>
          <p className="text-[#64748b] mt-4 max-w-2xl mx-auto">
            Explore trending themes like Scandinavian minimalism, urban industrial, ethnic fusion,
            and nature-inspired palettes. All ideas crafted by professionals for your dream home.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {['/design/style1.png', '/design/style2.png', '/design/style3.png', '/design/style4.png'].map(
            (img, i) => (
              <Link href="/contactus" key={i}>
                <div className="relative h-64 rounded-xl overflow-hidden cursor-pointer">
                  <Image src={img} alt={`Style ${i}`} fill className="object-cover" />
                </div>
              </Link>
            )
          )}
        </div>
      </section>

      {/* --- NEW Section: Our Work — Photos & Videos --- */}
      <section className="mt-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent">
            Our Work — Photos & Videos
          </h3>
          <Link
            href="/ourwork"
            className="text-sm px-4 py-2 rounded-full border border-[#e5e7eb] bg-white hover:border-[#1d4ed8]/50 transition"
          >
            View All →
          </Link>
        </div>

        {/* Photos Grid (FIXED: has height + object-contain) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {galleryPhotos.map((src, i) => (
            <figure
              key={src}
              className={`fade-up opacity-0 translate-y-6 transition-all duration-700 ease-out delay-[${i * 80}ms] relative pb-[66%] rounded-xl overflow-hidden bg-white border border-[#e5e7eb]`}
            >
              {/* pb-[66%] gives ~3:2 aspect; ensures container has height */}
              <Image
                src={src}
                alt={`Work photo ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-contain"   // fit any dimension without crop
                // priority={i < 2}          // (optional) eager-load first few
              />
              <figcaption className="absolute left-2 bottom-2 text-[11px] px-2 py-0.5 rounded bg-white/80 backdrop-blur border border-[#e5e7eb] text-[#334155]">
                Photo
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Videos Grid (unchanged) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {galleryVideos.map((src, i) => (
            <div
              key={src}
              className={`fade-up opacity-0 translate-y-6 transition-all duration-700 ease-out delay-[${(i + 6) * 80}ms] relative rounded-xl overflow-hidden bg-white border border-[#e5e7eb]`}
            >
              <video
                src={src}
                className="w-full h-[220px] md:h-[260px] object-cover"
                controls
                playsInline
                preload="metadata"
              />
              <div className="absolute left-2 bottom-2 text-[11px] px-2 py-0.5 rounded bg-white/80 backdrop-blur border border-[#e5e7eb] text-[#334155]">
                Video
              </div>
            </div>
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
