import React from 'react'
import { FaServer, FaLayerGroup, FaShieldAlt, FaRobot, FaCreditCard, FaCogs } from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      icon: <FaServer className="text-accent text-3xl" />,
      title: 'Backend & API Development',
      description: 'Développement d’APIs sécurisées et scalables avec Laravel, .NET ou Node.js. Intégration avec applications web et mobiles.'
    },
    {
      icon: <FaLayerGroup className="text-accent text-3xl" />,
      title: 'SaaS Development',
      description: 'Création de plateformes SaaS complètes avec gestion des utilisateurs, rôles, dashboards et systèmes d’abonnement.'
    },
    {
      icon: <FaCreditCard className="text-accent text-3xl" />,
      title: 'Payment Integration',
      description: 'Intégration de systèmes de paiement sécurisés (Stripe, PayPal) et gestion des transactions.'
    },
    {
      icon: <FaShieldAlt className="text-accent text-3xl" />,
      title: 'Authentication & Security',
      description: 'Mise en place de systèmes sécurisés (JWT, OAuth2), gestion des rôles et protection contre XSS, CSRF.'
    },
    {
      icon: <FaRobot className="text-accent text-3xl" />,
      title: 'AI Integration',
      description: 'Intégration de solutions IA (chatbots, automatisation, APIs AI) dans des applications web et SaaS.'
    },
    {
      icon: <FaCogs className="text-accent text-3xl" />,
      title: 'Technical Consulting',
      description: 'Conseil en architecture backend, choix technologiques et optimisation des performances.'
    }
  ]

  return (
    <section id="services" className="py-16 md:py-24">
      <h2 className="section-title">Services</h2>
      <p className="text-lg md:text-xl text-text-light mb-12 max-w-2xl">
        Je transforme vos idées en applications web performantes et scalables.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {services.map((service, index) => (
          <div 
            key={index}
            className="bg-surface p-6 md:p-8 rounded-radius-sm border border-border transition-all duration-300 hover:border-accent hover:bg-white hover:translate-y-[-5px]"
            data-aos="fade-up"
            data-aos-delay={index * 50}
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
              {service.title}
            </h3>
            <p className="text-text-light">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <a href="#contact" className="btn btn-primary">
          Discuter d’un projet
        </a>
      </div>
    </section>
  )
}

export default Services