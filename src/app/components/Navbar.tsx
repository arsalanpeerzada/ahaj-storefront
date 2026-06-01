'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/collections/men', label: "Men" },
  { href: '/collections/women', label: "Women" },
  { href: '/products', label: 'Shop All' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-[rgba(197,160,89,0.1)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.25em] text-[#C5A059] uppercase transition-opacity hover:opacity-80"
          >
            AHAJ
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase transition-colors duration-300 hover:text-[#C5A059] after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:w-0 after:bg-[#C5A059] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <Link
              href="/products"
              className="hidden text-[11px] font-medium tracking-[0.15em] text-[#C5A059] uppercase transition-opacity hover:opacity-70 sm:block"
            >
              Shop Now
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
              aria-label="Toggle menu"
            >
              <span
                className={`block h-[1.5px] w-6 bg-[#C5A059] transition-all duration-300 ${
                  menuOpen ? 'translate-y-[4.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-[#C5A059] transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-[#C5A059] transition-all duration-300 ${
                  menuOpen ? '-translate-y-[4.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/98 backdrop-blur-xl transition-all duration-500 md:hidden ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-2xl tracking-[0.2em] text-zinc-300 uppercase transition-all duration-300 hover:text-[#C5A059] hover:tracking-[0.3em]"
              style={{
                transitionDelay: menuOpen ? `${i * 80}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              {link.label}
            </Link>
          ))}

          <div
            className="mt-8 flex flex-col items-center gap-4"
            style={{
              transitionDelay: menuOpen ? '500ms' : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.3s ease-out',
            }}
          >
            <div className="h-px w-12 bg-[#C5A059]/30" />
            <a
              href="https://wa.me/923210355524?text=Hi%20AHAJ!%20I'd%20like%20to%20know%20more%20about%20your%20fragrances."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-4"
              onClick={() => setMenuOpen(false)}
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
