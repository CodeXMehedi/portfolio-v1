'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

import ProjectCard from '../card/ProjectCard';
import { projects } from '@/data/projects';
import ProjectModal from '../card/ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="lg:pb-40 pb-30">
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
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>

          <p className="text-zinc-400 max-w-2xl mx-auto mt-6">
            A collection of real-world projects showcasing my skills in
            frontend, backend and full-stack development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center mt-14">
          <Link
            href="/moreprojects"
            className="
              group
              relative
              px-8
              py-4
              rounded-xl
              border
              border-red-500/20
             bg-red-600 hover:bg-red-500
              backdrop-blur-xl
              overflow-hidden
              transition-all
              duration-300
              
              hover:shadow-[0_0_30px_rgba(255,0,0,0.15)]
            "
          >
            <span className="relative z-10 flex items-center gap-2">
              View More Projects
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-red-500/5" />
          </Link>
        </div>

        {/* Modal Later */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
