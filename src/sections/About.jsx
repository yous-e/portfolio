import React from 'react'

const About = () => {
  const stats = [
    { number: '40+', label: 'APIs sécurisées développées' },
    { number: '2+', label: 'Startups accompagnées' },
    { number: '100+', label: 'Utilisateurs impactés' }
  ]

  return (
    <section id="about" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
          À propos
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          
          {/* Texte */}
          <div className="lg:w-2/3 bg-white rounded-2xl p-8 shadow-lg">
            
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              <strong className="text-accent text-xl">
                Développeur backend spécialisé en APIs et SaaS
              </strong>
              <br />
              Je conçois des systèmes backend sécurisés et scalables pour startups et projets digitaux.
            </p>
            
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              J’aide à transformer des idées en applications fonctionnelles : APIs REST, 
              plateformes SaaS, authentification sécurisée et intégration de paiements.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed">
              Avec une stack moderne (Laravel, .NET, React), je développe des solutions 
              performantes, optimisées et prêtes à évoluer avec votre business.
            </p>

          </div>

          {/* Statistiques */}
          <div className="lg:w-1/3 space-y-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-all">
                <div className="text-4xl font-bold gradient-text">{stat.number}</div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About