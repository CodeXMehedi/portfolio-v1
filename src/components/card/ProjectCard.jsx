'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index, onViewDetails }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -10,
      }}
      className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50 flex flex-col"
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-red-500/5 blur-2xl"></div>

      {/* Image */}
      <div className="overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          width={800}
          height={500}
          className="w-full h-60 object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

        <p className="text-zinc-400 mb-5 line-clamp-3">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map(item => (
            <span
              key={item}
              className="px-3 py-1 text-xs rounded-full bg-red-500/10 text-red-400 border border-red-500/20"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto">
          <button
            onClick={() => onViewDetails?.(project)}
            className="
              w-full
              py-3
              rounded-xl
              border
              border-red-500/20
              bg-red-500/5
              text-red-400
              hover:bg-red-500
              hover:text-white
              transition-all
              duration-300
            "
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
