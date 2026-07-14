'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';





const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  // { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-red-500/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 ">
        <div className="h-20 md:h-24 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-3xl md:text-4xl font-extrabold tracking-tight mr-0 lg:mr-10"
          >
            <span className="text-white">M</span>
            <span className="text-red-500">.</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(link => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative  font-medium text-zinc-300 hover:text-white transition-all duration-300"
              >
                {link.name}

                <span className="absolute left-0 -bottom-2 h-0.5 w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="hidden md:flex w-fit px-5 py-3 rounded-full border border-red-500/50 text-white"
            >
              {' '}
              Let's Talk{' '}
            </a>
          

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-3xl"
          >
            {isOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? 'max-h-125 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-red-500/10 px-6 py-6">
          <div className="flex flex-col gap-6">
            {navLinks.map(link => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-zinc-300 hover:text-red-500 transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Social */}

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-fit px-5 py-3 rounded-full border border-red-500/50 text-white"
            >
              {' '}
              Let's Talk{' '}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
