'use client';

import { motion } from 'framer-motion';
import { FaCode, FaServer, FaReact, FaDatabase } from 'react-icons/fa';

const services = [
  {
    title: 'Frontend Development',
    icon: FaCode,
    description:
      'Building responsive, modern and user-friendly interfaces with React, JavaScript and Tailwind CSS.',
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description:
      'Developing secure APIs and server-side applications using Node.js and Express.js.',
  },
  {
    title: 'React & Next.js',
    icon: FaReact,
    description:
      'Creating fast, scalable and SEO-friendly web applications with React and Next.js.',
  },
  {
    title: 'Database Integration',
    icon: FaDatabase,
    description:
      'Designing and integrating MongoDB databases for efficient data management.',
  },
];

const Services = () => {
  return (
    <section id="services" className="pb-30 lg:pb-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-red-500 uppercase tracking-[4px] text-sm mb-4">
            Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            What I Can Help With
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group relative rounded-2xl border border-red-500/20 bg-zinc-900/50 p-8 overflow-hidden"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl"></div>

                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-red-500/60"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-red-500/60"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-red-500/60"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-red-500/60"></div>

                <div className="relative z-10">
                  <motion.div
                    animate={{
                      y: [0, -6, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    <Icon className="text-red-500 text-4xl mb-6" />
                  </motion.div>

                  <h3 className="text-2xl font-semibold mb-4">
                    {service.title}
                  </h3>

                  <p className="text-zinc-400 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
