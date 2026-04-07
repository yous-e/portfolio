import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="text-center py-16 border-t border-border text-text-light">
      <div className="flex justify-center gap-8 mb-6">
        <a href="https://github.com/yous-e" target="_blank" rel="noopener noreferrer" className="text-2xl text-text-light transition-all duration-300 hover:text-accent hover:-translate-y-1">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/khater-youssef-3a679020b" target="_blank" rel="noopener noreferrer" className="text-2xl text-text-light transition-all duration-300 hover:text-accent hover:-translate-y-1">
          <FaLinkedin />
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer" className="text-2xl text-text-light transition-all duration-300 hover:text-accent hover:-translate-y-1">
          <FaTwitter />
        </a>
      </div>
      <p>© 2026 Youssef Khater – Développeur Full‑Stack, spécialiste backend.</p>
      <p className="mt-5 text-sm">Design moderne · React/Tailwind · Animations Framer Motion</p>
    </footer>
  )
}

export default Footer