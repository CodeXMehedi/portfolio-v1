'use client';

import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from 'react-icons/fa';

import { SiNextdotjs, SiExpress, SiMongodb } from 'react-icons/si';

const skills = [
  {
    name: 'HTML',
    icon: FaHtml5,
  },
  {
    name: 'CSS',
    icon: FaCss3Alt,
  },
  {
    name: 'JavaScript',
    icon: FaJs,
  },
  {
    name: 'React',
    icon: FaReact,
  },
  {
    name: 'Next.js',
    icon: SiNextdotjs,
  },
  {
    name: 'Node.js',
    icon: FaNodeJs,
  },
  {
    name: 'Express.js',
    icon: SiExpress,
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="pb-30 lg:pb-40">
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
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Technologies I Work With
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                }}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center overflow-hidden"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"></div>
                <motion.div
                  className="absolute inset-0 rounded-2xl border border-red-500/20"
                  animate={{
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.2,
                  }}
                />
                <div className="relative z-10">
                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.2,
                    }}
                  >
                    <Icon className="text-5xl mx-auto text-red-500 mb-5" />
                  </motion.div>

                  <h3 className="text-2xl font-semibold">{skill.name}</h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
