'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Red Drop-Blood Donation System...',
    image: '/images/project11.PNG',
    features:
      'Create and manage blood requests, connect donors with recipients, support role-based access for Admins, Donors, and Volunteers, and enable organization funding through Stripe integration.',
    live: 'https://blood-donation-59bc0.web.app/',
    github: 'https://github.com/CodeXMehedi/blood-donation-clientside.git',
    tech: [
      'React',
      'Node.js + Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Firebase',
    ],
  },
  {
    title: 'Kindora-Caregiver Booking Platform...',
    image: '/images/project12.PNG',
    features:
      'Access professional caregiving services for babies, seniors, individuals with special needs, and post-surgery patients through experienced and trusted care providers.',
    live: 'https://kindora-one.vercel.app/',
    github: 'https://github.com/CodeX',
    tech: ['Next.js', 'MongoDB', 'Tailwind CSS', 'NextAuth.js'],
  },
  {
    title: 'PawMart-Pet Adoption app...',
    image: '/images/project10.PNG',
    features:
      'A pet adoption and marketplace platform featuring pet listings, adoption requests, pet products, user communication, order management, and responsive design.',
    live: 'https://petmart-pawmart.web.app/',
    github: 'https://github.com/CodeXMehedi/pawmart-server.git',
    tech: [
      'React',
      'Node.js + Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Firebase',
    ],
  },
  {
    title: "Cat's Eye-Kid's Toy Market...",
    image: '/images/Capture9.PNG',
    features:'A toy marketplace platform designed to bring joy and learning to children through a wide range of educational and entertaining toys.',
    live: 'https://kids-toys-market.web.app/',
    github: 'https://github.com/CodeXMehedi/Kids-Toys.git',
    tech: ['React', 'Tailwind CSS', 'Firebase'],
  },
  {
    title: 'Apps Galaxy-Apps Collection',
    image: '/images/project8.PNG',
    features:'',
    live: 'https://roaring-smakager-82eb07.netlify.app/',
    github: 'https://github.com/CodeXMehedi/Apps-Galaxy.git',
    tech: ['JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'CS-Ticket System',
    features:'',
    image: '/images/project7.PNG',
    live: 'https://dulcet-chaja-f07d63.netlify.app/',
    github: 'https://github.com/CodeXMehedi',
    tech: ['JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Emergency Hotline',
    image: '/images/project5.PNG',
    features:'',
    live: 'https://codexmehedi.github.io/Emergency-hotline/',
    github: 'https://github.com/CodeXMehedi/Emergency-hotline.git',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
];

const Projects = () => {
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
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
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
              className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50"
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
              <div className="relative z-10 p-6">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className='mb-5'>{ project?.features}</p>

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

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 transition"
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-700 hover:border-red-500 transition"
                  >
                    <FaGithub />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
