import React, { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const navLinks = [
    { name: 'Accueil', href: '#hero' },
    { name: 'À propos', href: '#about' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Projets', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleClick = (e, href) => {
    e.preventDefault()
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-white/80 backdrop-blur-sm py-3'
      }`}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            {/* Logo - بدون خلفية */}
            <a 
              href="#hero" 
              onClick={(e) => handleClick(e, '#hero')}
              className="hover:opacity-90 transition"
            >
              <svg width="180" height="70" viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="gradYK" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb"/>
                    <stop offset="100%" stopColor="#7c3aed"/>
                  </linearGradient>
                  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#00000033"/>
                  </filter>
                </defs>

                {/* تم إزالة rect الخاص بالخلفية */}

                {/* <YK> code-style logo */}
                <text x="30" y="65" fontSize="50" fontFamily="monospace" fontWeight="700"
                      fill="url(#gradYK)" filter="url(#shadow)">
                  &lt;YK&gt;
                </text>
              </svg>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6 lg:gap-9">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="font-semibold text-gray-700 hover:text-accent transition-colors duration-200 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl text-gray-700 hover:text-accent transition-colors z-50"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed left-0 right-0 bg-white/95 backdrop-blur-xl shadow-xl transition-all duration-300 overflow-hidden ${
            isOpen 
              ? 'max-h-[400px] opacity-100' 
              : 'max-h-0 opacity-0'
          }`}
          style={{ top: scrolled ? '68px' : '78px' }}
        >
          <div className="flex flex-col items-center py-6 gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="font-semibold text-gray-700 hover:text-white hover:bg-accent px-8 py-3 rounded-full w-full max-w-[200px] text-center transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-[90px]"></div>
    </>
  )
}

export default Navbar