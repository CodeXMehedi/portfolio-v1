'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import ProjectModal from '@/components/card/ProjectModal';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/card/ProjectCard';

const ProjectsPage = () => {
  const allProjects = projects.filter(project => !project.featured);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="min-h-screen pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-red-500 uppercase tracking-[4px] text-sm mb-4">
            Portfolio
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">All Projects</h1>

          <p className="text-zinc-400 max-w-2xl mx-auto">
            Explore my complete collection of frontend, backend and MERN-stack
            development projects.
          </p>

          <Link
            href="/"
            className="
              inline-flex
              mt-8
              items-center
              gap-2
              px-6
              py-3
              rounded-xl
              border
              border-red-500/20
              bg-zinc-900/50
              hover:border-red-500/50
              transition-all
              duration-300
            "
          >
            ← Back To Home
          </Link>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>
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

export default ProjectsPage;
