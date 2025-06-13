'use client';

import Link from 'next/link';
import { FaWhatsapp, FaEnvelope, FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-movelo-blue text-movelo-light py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-movelo-yellow">Movelo</h3>
            <p className="mb-4">
              La plataforma que conecta pequeños comercios con repartidores cercanos, optimiza rutas y reduce costos de entrega.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="https://wa.me/+573XXXXXXXXX"  
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="text-movelo-yellow hover:text-movelo-lime transition"
              >
                <FaWhatsapp size={24} />
              </motion.a>
              <motion.a 
                href="mailto:contacto@movelo.co" 
                whileHover={{ scale: 1.1 }}
                className="text-movelo-yellow hover:text-movelo-lime transition"
              >
                <FaEnvelope size={24} />
              </motion.a>
              <motion.a 
                href="https://instagram.com/movelo.co" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="text-movelo-yellow hover:text-movelo-lime transition"
              >
                <FaInstagram size={24} />
              </motion.a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 text-movelo-yellow">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#about" className="hover:text-movelo-yellow transition">
                  ¿Qué es Movelo?
                </Link>
              </li>
              <li>
                <Link href="/#benefits" className="hover:text-movelo-yellow transition">
                  Beneficios
                </Link>
              </li>
              <li>
                <Link href="/#metrics" className="hover:text-movelo-yellow transition">
                  Métricas
                </Link>
              </li>
              <li>
                <Link href="/pitch" className="hover:text-movelo-yellow transition">
                  Para Inversionistas
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 text-movelo-yellow">Contacto</h3>
            <p className="mb-2">¿Quieres saber más?</p>
            <Link 
              href="/#cta" 
              className="inline-block bg-movelo-yellow text-movelo-blue px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition mt-2"
            >
              Contáctanos
            </Link>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Movelo. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
