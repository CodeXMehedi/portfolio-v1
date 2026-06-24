'use client';

import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
  {
    degree: 'B.Sc. Eng. in Computer Science',
    institute: 'Rabindra Maitree University',
    year: '2022 - Present',
    description:
      'Focused on programming, web development, software engineering fundamentals and database management.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institute: 'Kumarkhali Govt. College',
    year: '2017-19',
    description:
      'Completed Higher Secondary education in Science and interested in analysis and decision making.',
  },
];

const Education = () => {
  return (
    <section id="education" className="mb-30 lg:mb-40">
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
            Education
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My Academic Journey
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-5 top-0 h-full w-px bg-red-500/20"></div>

          <div className="space-y-10">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative pl-16"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-6 w-10 h-10 rounded-full bg-black border border-red-500 flex items-center justify-center">
                  <FaGraduationCap className="text-red-500 text-sm" />
                </div>

                {/* Card */}
                <div className="group relative rounded-2xl border border-red-500/20 bg-zinc-900/50 p-8 overflow-hidden">
                  <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl"></div>

                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-red-500/60"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-red-500/60"></div>

                  <div className="relative z-10">
                    <span className="text-red-500 text-sm font-medium">
                      {item.year}
                    </span>

                    <h3 className="text-2xl font-bold mt-2">{item.degree}</h3>

                    <p className="text-zinc-400 mt-2">{item.institute}</p>

                    <p className="text-zinc-500 mt-4 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
