'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

type TestimonialProps = {
  quote: string;
  name: string;
  position: string;
  company: string;
  imageUrl?: string;
};

const testimonials: TestimonialProps[] = [
  {
    quote: "Movelo transformó nuestras entregas. Pasamos de un 60% de entregas a tiempo a un impresionante 95%. Nuestros clientes están más satisfechos y nuestro negocio ha crecido.",
    name: "Ana Martínez",
    position: "Propietaria",
    company: "Café Del Barrio",
    imageUrl: "/testimonial-1.jpg", // Placeholder
  },
  {
    quote: "La facilidad de uso y el ahorro de costos son impresionantes. Hemos reducido nuestros gastos en entregas en un 30% desde que empezamos a usar Movelo.",
    name: "Carlos Rodríguez",
    position: "Gerente",
    company: "Mercado Express",
    imageUrl: "/testimonial-2.jpg", // Placeholder
  },
  {
    quote: "Las notificaciones por WhatsApp son un game-changer. Nuestros clientes saben exactamente cuándo llegará su pedido y eso ha reducido enormemente las llamadas preguntando por el estado de las entregas.",
    name: "Laura Gómez",
    position: "Dueña",
    company: "Delicias Caseras",
    imageUrl: "/testimonial-3.jpg", // Placeholder
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [autoplay, setAutoplay] = useState(true);
  
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    
    if (autoplay && isInView) {
      interval = setInterval(() => {
        nextTestimonial();
      }, 5000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentIndex, autoplay, isInView]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-movelo-blue">Lo que <span className="text-movelo-yellow">dicen</span> nuestros clientes</h2>
          <motion.div 
            className="w-24 h-1 bg-movelo-yellow mx-auto mb-8"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Negocios que confían en Movelo para sus entregas y han mejorado sus operaciones
          </p>
        </motion.div>

        <motion.div 
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {/* Decorative elements */}
          <div className="hidden md:block absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
            <motion.div 
              className="w-20 h-20 rounded-full border-4 border-movelo-yellow/20"
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          
          <div className="hidden md:block absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4">
            <motion.div 
              className="w-32 h-32 rounded-full border-4 border-movelo-blue/20"
              animate={isInView ? { scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] } : { scale: 1, opacity: 1 }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          
          <div className="overflow-hidden rounded-2xl shadow-xl bg-white">
            <div className="overflow-hidden relative bg-gradient-to-br from-movelo-blue to-movelo-blue/90 p-3 md:p-5">
              <motion.div 
                className="absolute inset-0 bg-grid-white/[0.05] bg-[length:20px_20px]"
                animate={isInView ? { y: [-20, 0, -20] } : { y: 0 }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="flex justify-between items-center relative z-10">
                <div className="text-white font-medium">Testimonios verificados</div>
                <motion.button 
                  onClick={() => setAutoplay(!autoplay)}
                  className={`text-xs rounded-full px-3 py-1 transition-colors ${autoplay ? 'bg-movelo-yellow text-movelo-blue' : 'bg-white/20 text-white'}`}
                >
                  {autoplay ? 'Auto' : 'Manual'}
                </motion.button>
              </div>
            </div>
            
            <div className="p-8 md:p-12 relative">
              {/* Quote mark */}
              <div className="absolute top-6 left-6 text-8xl text-gray-100 font-serif leading-none">&ldquo;</div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="min-h-[220px] flex flex-col justify-between relative z-10"
                >
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
                    <div className="w-20 h-20 md:w-28 md:h-28 relative flex-shrink-0 rounded-xl overflow-hidden">
                      {/* Gradient background with initial */}
                      <div className="w-full h-full bg-gradient-to-br from-movelo-blue to-movelo-blue/80 flex items-center justify-center text-white text-3xl font-bold">
                        {testimonials[currentIndex].name.charAt(0)}
                      </div>
                      
                      {/* Company logo or additional styling could go here */}
                      <div className="absolute bottom-0 left-0 right-0 py-1 bg-movelo-yellow/80 text-xs font-medium text-center text-movelo-blue">
                        {testimonials[currentIndex].company.split(' ')[0]}
                      </div>
                    </div>
                    
                    <div className="flex-1 max-w-3xl">
                      <p className="text-gray-700 text-lg md:text-xl mb-8 leading-relaxed relative">
                        {testimonials[currentIndex].quote}
                      </p>
                      
                      <div className="flex items-center">
                        <div>
                          <h4 className="font-bold text-movelo-blue text-lg">{testimonials[currentIndex].name}</h4>
                          <p className="text-gray-500">{testimonials[currentIndex].position}, <span className="text-movelo-yellow font-medium">{testimonials[currentIndex].company}</span></p>
                        </div>
                        
                        <div className="ml-auto flex">
                          {Array(5).fill(0).map((_, i) => (
                            <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-movelo-yellow" viewBox="0 0 20 20" fill="currentColor">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center mt-10 space-x-6">
            <motion.button 
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1, backgroundColor: "#f4f4f4" } as any}
              whileTap={{ scale: 0.95 }}
              onFocus={() => setAutoplay(false)}
              className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center border border-gray-200 text-movelo-blue"
              aria-label="Testimonio anterior"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            
            <div className="flex items-center space-x-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setAutoplay(false);
                  }}
                  whileHover={{ scale: 1.2 } as any}
                  whileTap={{ scale: 0.9 }}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-movelo-yellow scale-125' : 'bg-gray-300'}`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>
            
            <motion.button 
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1, backgroundColor: "#f4f4f4" } as any}
              whileTap={{ scale: 0.95 }}
              onFocus={() => setAutoplay(false)}
              className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center border border-gray-200 text-movelo-blue"
              aria-label="Siguiente testimonio"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-movelo-blue">¿Listo para transformar tus entregas?</h3>
          <motion.button 
            whileHover={{ scale: 1.05 } as any}
            whileTap={{ scale: 0.98 }}
            className="btn-primary px-8 py-3 text-lg font-medium inline-flex items-center gap-2"
          >
            Programa una demo
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
