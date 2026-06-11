import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onRegisterClick, onPortalClick, hasSubmissions, activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-md py-4' 
          : 'bg-transparent border-b border-transparent py-6'
      }`}
    >
      <nav id="navbar-main" className="flex justify-between items-center w-full px-4 md:px-6 max-w-[1280px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-on-primary">
            M
          </div>
          <div className="font-headline text-lg md:text-xl font-bold tracking-tight text-gradient bg-clip-text">
            Mahreen Indonesia
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 bg-surface-container/30 border border-outline-variant/10 rounded-full py-2 px-6 backdrop-blur-sm">
          {['hero', 'ekosistem', 'program', 'faq'].map((sec) => (
            <button 
              key={sec}
              onClick={() => scrollToSection(sec)} 
              className={`font-sans text-sm font-medium transition-colors duration-300 hover:text-primary capitalize ${
                activeSection === sec ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {sec === 'hero' ? 'Beranda' : sec === 'program' ? 'Program' : sec}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {hasSubmissions && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onPortalClick}
              className="flex items-center gap-2 px-4 py-2 border border-outline-variant/30 text-on-surface rounded-full text-sm font-medium hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-secondary" />
              Portal Saya
            </motion.button>
          )}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRegisterClick}
            className="bg-primary-container text-on-primary-container hover:bg-red-700 hover:text-white px-5 py-2.5 rounded-full font-headline font-semibold text-sm transition-all duration-300 shadow-md active:scale-95 cursor-pointer"
          >
            Batch 1 <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-1">Buka</span>
          </motion.button>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex items-center gap-2 md:hidden">
          {hasSubmissions && (
            <button
              onClick={onPortalClick}
              className="p-2 border border-outline-variant/30 rounded-full text-secondary hover:bg-surface-container transition-colors"
            >
              <UserCheck className="w-5 h-5" />
            </button>
          )}
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-on-surface hover:text-primary cursor-pointer">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden w-full bg-background/95 backdrop-blur-2xl border-b border-outline-variant/20 overflow-hidden"
          >
            <div className="flex flex-col gap-5 px-6 py-8">
              {['hero', 'ekosistem', 'program', 'faq'].map((sec) => (
                <button 
                  key={sec}
                  onClick={() => scrollToSection(sec)} 
                  className={`font-headline text-left text-base font-semibold py-1 border-b border-outline-variant/5 transition-colors capitalize ${
                    activeSection === sec ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {sec === 'hero' ? 'Beranda' : sec === 'ekosistem' ? 'Ekosistem Utama' : sec === 'program' ? 'Program Detail' : 'FAQ'}
                </button>
              ))}
              
              <div className="flex flex-col gap-3 pt-4">
                {hasSubmissions && (
                  <button onClick={() => { setIsOpen(false); onPortalClick(); }} className="flex justify-center items-center gap-2 w-full border border-secondary/30 text-secondary px-5 py-3 rounded-full text-sm font-semibold">
                    <UserCheck className="w-4 h-4" /> Portal Saya
                  </button>
                )}
                <button onClick={() => { setIsOpen(false); onRegisterClick(); }} className="w-full font-headline font-semibold text-center py-3.5 rounded-full text-base flex justify-center items-center gap-2 bg-gradient-to-r from-primary to-secondary text-black">
                  Daftar Sekarang <ArrowRight className="w-5 h-5 animate-pulse" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}