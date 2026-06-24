'use client';
import { TypeAnimation } from 'react-type-animation';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-30 lg:pt-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 items-center gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 border border-zinc-800 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <TypeAnimation
                sequence={['MERN Stack Developer', 2000, '', 500]}
                speed={50}
                repeat={Infinity}
                className="text-xs tracking-[3px] text-zinc-400 uppercase"
              />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-none">
              Hi, I'm
            </h1>

            <h2 className="text-5xl md:text-6xl font-bold text-red-500 mt-3">
              Khalekuzzaman
            </h2>

            <p className="mt-8 text-zinc-400 text-lg max-w-xl leading-relaxed">
              I build modern, scalable and high-performance web applications
              that solve real-world problems.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <a
                href="#projects"
                className="bg-red-600 hover:bg-red-500 transition px-8 py-4 rounded-xl font-medium"
              >
                View Projects
              </a>

              <a
                href="https://drive.google.com/uc?export=download&id=14eMGynBSinjcxY3MAn3L-xp_vPxrjGfp"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-red-500 pb-1 text-zinc-300 hover:text-white transition"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="relative  mt-6 lg:mt-0">
              {/* Glow */}
              <div className="absolute inset-0 bg-red-600/20 blur-[120px] rounded-full"></div>

              {/* Outer Ring */}
              <div className="absolute -inset-8  rounded-full border border-red-500/20"></div>

              {/* Inner Ring */}
              <div className="absolute -inset-16 rounded-full border border-red-500/10"></div>

              {/* Image */}
              <motion.div
                className="relative z-10"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Image
                  src="/images/me.png"
                  alt="Khalekuzzaman"
                  width={250}
                  height={250}
                  priority
                  className="rounded-full  w-62.5 h-62.5 md:w-87.5 md:h-87.5  object-cover border border-red-500/20"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
