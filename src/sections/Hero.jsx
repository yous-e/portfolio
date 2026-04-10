import React from 'react'
import { FaCodeBranch, FaArrowDown, FaComment, FaFilePdf } from 'react-icons/fa'

const Hero = () => {
  return (
    <section 
      id="hero" 
      className="flex flex-col lg:flex-row items-center justify-between gap-12 py-10 lg:py-20" 
      data-aos="fade-up"
    >
      {/* LEFT */}
      <div className="flex-1">
        <span className="inline-flex items-center gap-2 bg-accent/10 text-accent px-6 py-2.5 rounded-full text-sm font-semibold backdrop-blur-sm border border-accent/20 mb-6">
          <FaCodeBranch className="text-sm" /> 
          Full-Stack · Spécialiste Backend Laravel & .NET
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-primary mb-5">
          Youssef <span className="gradient-text">Khater</span>
        </h1>

        <p className="text-lg md:text-xl text-text-light mb-9 max-w-xl">
          Développeur Full-Stack avec une forte orientation backend.<br />
          APIs sécurisées, SaaS, FinTech – des applications scalables et orientées business.
        </p>

        <div className="flex flex-wrap gap-5">
          <a 
            href="#projects" 
            className="inline-flex items-center gap-3 bg-accent-gradient text-white px-8 py-3.5 rounded-full font-semibold shadow-lg shadow-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <FaArrowDown /> Voir les projets
          </a>

          <a 
            href="#contact" 
            className="inline-flex items-center gap-3 border-2 border-border bg-white/60 backdrop-blur-sm text-text-dark px-8 py-3.5 rounded-full font-semibold transition-all duration-300 hover:border-accent hover:bg-white hover:text-accent"
          >
            <FaComment /> Contact
          </a>

          {/* ✅ CV من public */}
          <a 
            href="/cv.pdf" 
            download 
            className="inline-flex items-center gap-3 border-2 border-primary bg-white text-primary px-8 py-3.5 rounded-full font-semibold transition-all duration-300 hover:bg-primary hover:text-white"
          >
            <FaFilePdf /> CV
          </a>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex-1 flex justify-center">
        <img 
          src="/photo.png"   // ✅ هنا الحل الصحيح
          alt="Youssef Khater" 
          className="w-full max-w-md object-contain"
        />
      </div>
    </section>
  )
}

export default Hero