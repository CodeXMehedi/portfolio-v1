'use client';
import { TypeAnimation } from 'react-type-animation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import MatrixBackground from '../shared/MatrixBackground';

const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center pt-30 lg:pt-40 pb-30 overflow-hidden ">
      <MatrixBackground />

      {/* <div className="absolute inset-0 bg-[#050505]/30 z-[1]" /> */}

      <div className="absolute inset-0 z-1 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.05),transparent_75%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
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
                Download Resume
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
            <div className="relative  mt-16 lg:mt-0">
              {/* Glow */}
              <div className="absolute inset-0 bg-red-600/20 blur-[200px] rounded-full"></div>

              {/* Outer Ring */}
              <div className="absolute -inset-8  rounded-full border-2 lg:border border-red-500/20"></div>

              {/* Inner Ring */}
              <div className="absolute -inset-16 rounded-full border-2 lg:border border-red-500/10"></div>

              {/* Image */}
              <motion.div
                className="relative z-10"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 3,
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
                  className="rounded-full  w-60 h-60 md:w-87.5 md:h-87.5  object-cover border  border-red-500/20 rotate-3"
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
