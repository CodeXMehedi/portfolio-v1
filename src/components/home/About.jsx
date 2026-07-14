'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaCode, FaHeart } from 'react-icons/fa';
import { LuBoxes } from 'react-icons/lu';

const About = () => {
  return (
    <section id="about" className="lg:pb-40 pb-30 pt-30 border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            className="lg:flex justify-center hidden "
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-red-600/20 blur-[100px] rounded-full"></div>

              <Image
                src="/images/me.png"
                alt="Mehedi Hasan"
                width={380}
                height={380}
                className="relative z-10 rounded-3xl"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-red-500 uppercase tracking-[3px] text-sm mb-5">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              I'm a Passionate MERN Stack Developer
            </h2>

            <p className="mt-6 text-zinc-400 leading-relaxed">
              I love building user centric web applications, learning new technologies
              and solving real-world problems through clean and scalable code.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-12">
              <motion.div
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <LuBoxes className="text-red-500 text-2xl mb-3" />
                <h3 className="text-3xl font-bold">5+</h3>
                <p className="text-zinc-500 text-sm mt-1">Projects</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <FaCode className="text-red-500 text-2xl mb-3" />
                <h3 className="text-3xl font-bold">08+</h3>
                <p className="text-zinc-500 text-sm mt-1">Technologies</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <FaHeart className="text-red-500 text-2xl mb-3" />
                <h3 className="text-3xl font-bold">99%</h3>
                <p className="text-zinc-500 text-sm mt-1">Passion</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
