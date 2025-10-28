'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Design', href: '/design' },
  { name: 'About Us', href: '/aboutus' },
  { name: 'Services', href: '/service' },
  { name: 'Contact Us', href: '/contactus' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-[#d4af37]/50 bg-[#0b0b0b]/95 backdrop-blur supports-[backdrop-filter]:backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logokhan.png"
            alt="Anya Interior Design Logo"
            width={100}
            height={50}
            className="h-20 object-contain scale-140"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-2 text-white font-medium">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname?.startsWith(link.href);

            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'px-3 py-2 rounded-md transition-colors',
                    isActive
                      ? 'bg-[#d4af37] text-black'
                      : 'text-white hover:text-[#d4af37]'
                  ].join(' ')}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          aria-label="Toggle Menu"
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="text-3xl leading-none">☰</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0f0f0f] px-6 pb-4 border-t border-[#d4af37]/40">
          <ul className="flex flex-col space-y-2 text-white font-medium">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(link.href);

              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={[
                      'block px-4 py-3 rounded-md transition-colors',
                      isActive
                        ? 'bg-[#d4af37] text-black'
                        : 'hover:text-[#d4af37]'
                    ].join(' ')}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
