'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiX } from 'react-icons/hi';

const ProjectModal = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Overlay */}
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 50,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 50,
            }}
            transition={{
              duration: 0.35,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              z-1000
              w-[95%]
              max-w-4xl
              -translate-x-1/2
              -translate-y-1/2
              max-h-[90vh]
              overflow-y-auto
              rounded-3xl
              border
              border-red-500/20
              bg-zinc-950
              shadow-[0_0_80px_rgba(255,0,0,0.15)]
            "
          >
            {/* Red Glow */}
            <div className="absolute inset-0 bg-red-500/5 blur-3xl pointer-events-none" />

            {/* Close */}
            <button
              onClick={onClose}
              className="
                absolute
                top-5
                right-5
                z-50
                w-11
                h-11
                rounded-full
                border
                border-red-500/20
                bg-black/50
                flex
                items-center
                justify-center
                hover:text-red-500
                transition
              "
            >
              <HiX size={24} />
            </button>

            {/* Image */}
            <div className="relative h-62.5 md:h-100 overflow-hidden ">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative p-8 md:p-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                {project.title}
              </h2>

              {/* Overview */}
              <div className="mb-10">
                <h3 className="text-red-500 text-lg font-semibold mb-3">
                  Project Overview
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Features */}
              <div className="mb-10">
                <h3 className="text-red-500 text-lg font-semibold mb-4">
                  Key Features
                </h3>

                <ul className="space-y-3">
                  {project.features?.map((feature, idx) => (
                    <li key={idx} className="text-zinc-300 flex gap-3">
                      <span className="text-red-500">●</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges */}
              <div className="mb-10">
                <h3 className="text-red-500 text-lg font-semibold mb-4">
                  Challenges Faced
                </h3>

                <p className="text-zinc-400">{project.challenges}</p>
              </div>

              {/* Future Improvements */}
              <div className="mb-10">
                <h3 className="text-red-500 text-lg font-semibold mb-4">
                  Future Improvements
                </h3>

                <p className="text-zinc-400">{project.improvements}</p>
              </div>

              {/* Tech */}
              <div className="mb-10">
                <h3 className="text-red-500 text-lg font-semibold mb-4">
                  Technologies Used
                </h3>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map(item => (
                    <span
                      key={item}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-red-500/10
                        border
                        border-red-500/20
                        text-red-400
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex
                    items-center
                    gap-2
                    px-6
                    py-3
                    rounded-xl
                    bg-red-600
                    hover:bg-red-500
                    transition
                  "
                >
                  <FaExternalLinkAlt />
                  Live Site
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex
                    items-center
                    gap-2
                    px-6
                    py-3
                    rounded-xl
                    border
                    border-zinc-700
                    hover:border-red-500
                    transition
                  "
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
