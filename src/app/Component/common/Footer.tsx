'use client';

import Image from 'next/image';
import Link from 'next/link';

const BRAND = {
  name: 'Anya Interior Designs',
  tagline: 'Thoughtful spaces, built for living.',
  logo: '/logo4K.png',
  email: 'rohitanya385@gmail.com',
  phone: '+919651672003',
  address: 'H no 267 gali no 2 nainik vihar makanpur colony Pawan vihar khora colony near by shiv Hanuman mandir sec-62 Noida India',
};

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Brand + Tagline */}
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src={BRAND.logo}
              alt={`${BRAND.name} logo`}
              width={200}   
              height={80}  
              className="object-contain" 
              priority
            />
          </Link>
          <h2 className="sr-only">{BRAND.name}</h2>
          <p className="mt-3 text-sm text-gray-100">{BRAND.tagline}</p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/design" className="hover:underline">Design</Link></li>
            <li><Link href="/service" className="hover:underline">Services</Link></li>
            <li><Link href="/aboutus" className="hover:underline">About Us</Link></li>
            <li><Link href="/contactus" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm">
            Email: <a href={`mailto:${BRAND.email}`} className="underline">{BRAND.email}</a>
          </p>
          <p className="text-sm">
            Phone: <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="underline">{BRAND.phone}</a>
          </p>
          <p className="text-sm mt-2">{BRAND.address}</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-300/40 mt-10 pt-4 text-center text-sm text-gray-100">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
