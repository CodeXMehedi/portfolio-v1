'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';

import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa';

import { FaXTwitter } from 'react-icons/fa6';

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
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 ">
        <div className="h-20 md:h-24 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-3xl md:text-4xl font-extrabold tracking-tight lg:mr-60"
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

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://github.com/CodeXMehedi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-red-500/20 bg-zinc-900/50 text-zinc-400 hover:text-red-500 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(255,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/kh-khalekuzzaman-56a98a418/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-red-500/20 bg-zinc-900/50 text-zinc-400 hover:text-red-500 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(255,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://x.com/YOUR_X"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-red-500/20 bg-zinc-900/50 text-zinc-400 hover:text-red-500 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(255,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
            >
              <FaXTwitter />
            </a>

            <a
              href="https://web.facebook.com/kh.k.mehedi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-full border border-red-500/20 bg-zinc-900/50 text-zinc-400 hover:text-red-500 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(255,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
            >
              <FaFacebookF />
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-fit px-5 py-3 rounded-full border border-red-500/50 text-white"
            >
              {' '}
              Let's Talk{' '}
            </a>
          </div>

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
          isOpen ? 'max-h-150' : 'max-h-0'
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
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://github.com/YOUR_GITHUB"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="text-zinc-400 hover:text-red-500 text-xl transition" />
              </a>

              <a
                href="https://linkedin.com/in/YOUR_LINKEDIN"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn className="text-zinc-400 hover:text-red-500 text-xl transition" />
              </a>

              <a
                href="https://x.com/YOUR_X"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaXTwitter className="text-zinc-400 hover:text-red-500 text-xl transition" />
              </a>

              <a
                href="https://facebook.com/YOUR_FACEBOOK"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="text-zinc-400 hover:text-red-500 text-xl transition" />
              </a>
            </div>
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
