// src/sections/Contact.jsx
import React, { useState } from 'react'
import { FaEnvelope, FaUser, FaUserTag, FaLinkedin, FaGithub, FaPaperPlane } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulation d'envoi (remplacer par votre logique API)
    setTimeout(() => {
      console.log('Formulaire soumis :', formData)
      setSubmitStatus('success')
      setIsSubmitting(false)
      setFormData({ nom: '', prenom: '', email: '', message: '' })
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 1000)
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-bg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="section-title">Me contacter</h2>
          <p className="text-lg text-text-light max-w-2xl mx-auto">
            Une question, un projet ? Envoyez-moi un message, je vous répondrai rapidement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="100">
          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <FaEnvelope className="text-accent" /> Écrivez-moi
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-text-dark font-medium mb-1 flex items-center gap-2">
                  <FaUserTag className="text-accent text-sm" /> Nom
                </label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-text-dark font-medium mb-1 flex items-center gap-2">
                  <FaUser className="text-accent text-sm" /> Prénom
                </label>
                <input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition"
                  placeholder="Votre prénom"
                />
              </div>
              <div>
                <label className="block text-text-dark font-medium mb-1 flex items-center gap-2">
                  <FaEnvelope className="text-accent text-sm" /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition"
                  placeholder="exemple@email.com"
                />
              </div>
              <div>
                <label className="block text-text-dark font-medium mb-1 flex items-center gap-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition"
                  placeholder="Votre message..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent-gradient text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition hover:opacity-90 disabled:opacity-70"
              >
                {isSubmitting ? 'Envoi en cours...' : <><FaPaperPlane /> Envoyer</>}
              </button>
              {submitStatus === 'success' && (
                <p className="text-green-600 text-center mt-3">Message envoyé avec succès !</p>
              )}
            </form>
          </div>

          {/* Coordonnées et réseaux */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">Restons connectés</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <FaEnvelope className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-text-light">Email</p>
                    <a href="mailto:youssefkhatre@gmail.com" className="text-accent font-medium hover:underline">
                      youssefkhatre@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <FaLinkedin className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-text-light">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/in/khater-youssef-3a679020b"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent font-medium hover:underline"
                    >
                      khater-youssef
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <FaGithub className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-text-light">GitHub</p>
                    <a
                      href="https://github.com/yous-e"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent font-medium hover:underline"
                    >
                      yous-e
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-text-light text-sm">
                Disponible pour des missions freelance ou un poste en CDI.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact