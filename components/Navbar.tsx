'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Detect scroll to change navbar background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Work',     href: '#work',    color: 'text-red-500' },
    { name: 'Services', href: '#services', color: '' },
    { name: 'About',    href: '#about',    color: '' },
    { name: 'Contact',  href: '#contact',  color: '' },
  ];

  // ── Framer-motion variants (properly typed) ──────────────────────────────
  const menuVariants: Variants = {
    closed: { opacity: 0, x: '100%' },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      x: '100%',
      transition: { duration: 0.35, ease: 'easeIn' },
    },
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, y: 24 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.12 + i * 0.08, duration: 0.38, ease: 'easeOut' },
    }),
    exit: { opacity: 0, y: 16, transition: { duration: 0.2 } },
  };

  const footerVariants: Variants = {
    closed: { opacity: 0 },
    open:   { opacity: 1, transition: { delay: 0.55, duration: 0.4 } },
    exit:   { opacity: 0, transition: { duration: 0.2 } },
  };
  // ────────────────────────────────────────────────────────────────────────

  return (
    <>
      <motion.nav
        className={`fixed w-full top-0 z-50 transition-all duration-500 font-[family-name:var(--font-plus-jakarta-sans)] ${
          scrolled
            ? 'bg-black/95 backdrop-blur-lg border-b border-white/10 py-4'
            : 'bg-transparent py-6'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

          {/* Logo */}
          <a href="#home" className="flex items-center flex-shrink-0 z-[60]">
            <Image
              src="/gapy.png"
              alt="GAPY Nexus Logo"
              width={120}
              height={40}
              className="w-24 h-auto"
              priority
            />
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`relative group font-semibold transition-colors duration-300 ${
                    link.color || 'text-white hover:text-gray-300'
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-red-500 group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger — mobile only */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col justify-center gap-[5px] cursor-pointer z-[60] w-8 h-8"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className={`block w-7 h-0.5 bg-white rounded-full origin-center transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-7 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-7 h-0.5 bg-white rounded-full origin-center transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile full-screen menu ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="fixed inset-0 bg-black z-[55] flex flex-col items-center justify-center md:hidden"
          >
            {/* Subtle red accent glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(237,32,36,0.12)_0%,_transparent_70%)] pointer-events-none" />

            <ul className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  custom={i}
                  variants={linkVariants}
                  initial="closed"
                  animate="open"
                  exit="exit"
                >
                  <a
                    href={link.href}
                    className={`text-4xl font-bold tracking-tight transition-opacity hover:opacity-60 ${
                      link.color || 'text-white'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Footer contact info */}
            <motion.div
              variants={footerVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="absolute bottom-12 text-center"
            >
              <p className="text-xs text-gray-500 tracking-widest uppercase mb-1">Gapy Nexus Inc.</p>
              <p className="text-sm text-gray-400">+1 587 000 0000</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
