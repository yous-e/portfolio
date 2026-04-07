import React from 'react'
import { FaServer, FaDatabase, FaPaintBrush, FaTools } from 'react-icons/fa'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend & API',
      icon: <FaServer className="text-accent text-2xl" />,
      skills: ['PHP / Laravel', 'C# / .NET', 'Node.js', 'Spring Boot', 'REST API', 'JWT / OAuth2', 'Sanctum']
    },
    {
      title: 'Bases de données',
      icon: <FaDatabase className="text-accent text-2xl" />,
      skills: ['MySQL', 'PostgreSQL', 'SQLite', 'Optimisation SQL']
    },
    {
      title: 'Frontend',
      icon: <FaPaintBrush className="text-accent text-2xl" />,
      skills: ['React.js', 'Angular', 'TypeScript', 'EcmaScript 6', 'TailwindCSS', 'JavaScript']
    },
    {
      title: 'Outils & Méthodes',
      icon: <FaTools className="text-accent text-2xl" />,
      skills: ['Git', 'Jira / Trello', 'Swagger', 'Figma', 'Agile (Scrum)']
    }
  ]

  return (
    <section id="skills" className="py-16 md:py-24">
      <h2 className="section-title">Compétences techniques</h2>
      <p className="text-lg md:text-xl text-text-light mb-12 max-w-2xl">
        Backend, bases de données, frontend et outils – une stack complète.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="bg-surface rounded-radius-sm p-8 shadow-sm border border-border transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:border-accent/20"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <h3 className="flex items-center gap-3 text-2xl font-bold text-primary mb-7">
              {category.icon} {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, idx) => (
                <span key={idx} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills