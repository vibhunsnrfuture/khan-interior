'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Design', href: '/design' },
  { name: 'About Us', href: '/aboutus' },
  { name: 'Services', href: '/service' },
  { name: 'Contact Us', href: '/contactus' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white fixed top-0 left-0 w-full z-50 shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo4K.png"
            alt="Anya Interior Design Logo"
            width={90}  
            height={40}   
            className="h-20 object-contain" 
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-black font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="hover:text-gray-700 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          aria-label="Toggle Menu"
          className="md:hidden text-black focus:outline-none"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="text-3xl leading-none">☰</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 border-t">
          <ul className="flex flex-col space-y-3 text-black font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="block py-2 hover:text-gray-700"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
