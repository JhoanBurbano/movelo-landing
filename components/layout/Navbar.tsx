'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-movelo-blue/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="/logo.svg" 
              alt="Movelo Logo" 
              width={120} 
              height={40} 
              className="h-10 w-auto"
              priority
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink href="#about">¿Qué es Movelo?</NavLink>
          <NavLink href="#benefits">Beneficios</NavLink>
          <NavLink href="#metrics">Métricas</NavLink>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              href="#cta" 
              className="bg-movelo-yellow text-movelo-blue px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition"
            >
              Empieza gratis
            </Link>
          </motion.div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-movelo-light focus:outline-none"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-movelo-blue"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <MobileNavLink href="#about" onClick={() => setIsMenuOpen(false)}>¿Qué es Movelo?</MobileNavLink>
            <MobileNavLink href="#benefits" onClick={() => setIsMenuOpen(false)}>Beneficios</MobileNavLink>
            <MobileNavLink href="#metrics" onClick={() => setIsMenuOpen(false)}>Métricas</MobileNavLink>
            <Link 
              href="#cta" 
              className="bg-movelo-yellow text-movelo-blue px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Empieza gratis
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function NavLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link href={href} className="text-movelo-light hover:text-movelo-yellow transition">
        {children}
      </Link>
    </motion.div>
  );
}

function MobileNavLink({ href, onClick, children }: { href: string, onClick: () => void, children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="text-movelo-light hover:text-movelo-yellow transition block py-2" 
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
