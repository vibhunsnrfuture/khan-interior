'use client';

import Image from 'next/image';
import Link from 'next/link';

const BRAND = {
  name: 'Khan Interior Designs',
  tagline: 'All Kind Of Modular Kitchen, Almirah Shokesh, Bed, Curtain Rod. S.S Gate Aluminium Works Chimeny Etc.',
  logo: '/logokhan.png',
  email: 'aasifkhanjiii2@gmail.com',
  phone: '+917819004337,+919650984337',
  address:
    '527A, P5 Floor, Urbtech NPX, Sector 153 Noida UP.201301',
};

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0b0b0b] via-[#1a1a1a] to-[#0b0b0b] text-white py-10 border-t border-[#d4af37]/30">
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
          <p className="mt-3 text-sm text-slate-300">{BRAND.tagline}</p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#d4af37]">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/"
                className="hover:text-[#d4af37] transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/design"
                className="hover:text-[#d4af37] transition-colors duration-200"
              >
                Design
              </Link>
            </li>
            <li>
              <Link
                href="/service"
                className="hover:text-[#d4af37] transition-colors duration-200"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/aboutus"
                className="hover:text-[#d4af37] transition-colors duration-200"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contactus"
                className="hover:text-[#d4af37] transition-colors duration-200"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#d4af37]">
            Contact Us
          </h3>
          <p className="text-sm text-slate-300">
            Email:{' '}
            <a
              href={`mailto:${BRAND.email}`}
              className="hover:text-[#d4af37] underline transition"
            >
              {BRAND.email}
            </a>
          </p>
          <p className="text-sm text-slate-300">
            Phone:{' '}
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
              className="hover:text-[#d4af37] underline transition"
            >
              {BRAND.phone}
            </a>
          </p>
          <p className="text-sm mt-2 text-slate-400">{BRAND.address}</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#d4af37]/40 mt-10 pt-4 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
