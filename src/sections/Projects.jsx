import React from 'react'
import { FaBriefcase, FaTasks, FaArrowRight } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      icon: <FaBriefcase className="text-accent text-3xl mb-5" />,
      title: 'Port API',
      stack: ['Laravel', 'MySQL', 'Sanctum', 'Swagger'],
      description: 'API REST pour une plateforme de recrutement avec trois rôles (Admin, Recruteur, Candidat). Gestion des offres, candidatures, authentification sécurisée, documentation interactive.',
      link: '#'
    },
    {
      icon: <FaTasks className="text-accent text-3xl mb-5" />,
      title: 'TaskFlow',
      stack: ['Laravel', 'React', 'MySQL'],
      description: 'Application SaaS de gestion de tâches en équipe. Système de rôles (Admin, Manager, Membre), gestion des priorités, deadlines, et API REST connectée à un frontend React.',
      link: '#'
    }
  ]

  return (
    <section id="projects" className="py-16 md:py-24">
      <h2 className="section-title">Projets récents</h2>
      <p className="text-lg md:text-xl text-text-light mb-12 max-w-2xl">
        Deux réalisations marquantes, de la conception à la mise en production.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div 
            key={index}
            className="bg-surface rounded-radius-sm p-8 shadow-sm border border-border relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="group">
              {project.icon}
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">{project.title}</h3>
              <div className="flex flex-wrap gap-2 my-5">
                {project.stack.map((tech, idx) => (
                  <span key={idx} className="bg-indigo-50 text-accent px-4 py-1.5 rounded-full text-xs font-semibold">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-text-light mb-6 text-sm md:text-base">{project.description}</p>
              <a href={project.link} className="inline-flex items-center gap-2 text-accent font-bold group-hover:gap-3 transition-all">
                Code source <FaArrowRight className="transition-transform group-hover:translate-x-2" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects