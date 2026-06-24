'use client';

import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-900 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Text */}
          <div>
            <h2 className="text-4xl font-extrabold">
              M<span className="text-red-500">.</span>
            </h2>

            <p className="text-zinc-500 mt-2 max-w-xs">
              Building modern web applications with clean code and great user
              experiences.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-zinc-400">
            <a href="#about" className="hover:text-red-500 transition">
              About
            </a>

            <a href="#skills" className="hover:text-red-500 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-red-500 transition">
              Projects
            </a>

            <a href="#services" className="hover:text-red-500 transition">
              Services
            </a>

            <a href="#contact" className="hover:text-red-500 transition">
              Contact
            </a>
          </div>

          {/* Social */}
          <div className="flex gap-4">
            <a
              href="https://github.com/CodeXMehedi"
              target="_blank"
              className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              className="w-11 h-11 rounded-full border border-zinc-800 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition"
            >
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-900 mt-8 pt-6 text-center text-zinc-500 text-sm">
          © {new Date().getFullYear()} Khalekuzzaman. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
