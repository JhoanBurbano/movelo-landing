'use client';

import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-movelo-blue">¿Qué es <span className="text-movelo-yellow">Movelo</span>?</h2>
          <motion.div 
            className="w-24 h-1 bg-movelo-yellow mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
              <span className="font-semibold text-movelo-blue">Movelo</span> es la plataforma que revoluciona las entregas locales conectando pequeños comercios directamente con repartidores independientes cercanos a su ubicación.
            </motion.p>
            <motion.p variants={itemVariants} className="text-lg text-gray-700 mb-6 leading-relaxed">
              Mediante nuestra tecnología de optimización de rutas, conseguimos reducir hasta un 30% los tiempos de entrega y costos operativos, permitiendo que cualquier negocio pueda ofrecer un servicio de entregas profesional sin depender de grandes plataformas o comisiones abusivas.
            </motion.p>
            <motion.p variants={itemVariants} className="text-lg text-gray-700 mb-8 leading-relaxed">
              Desarrollada por un equipo con experiencia en logística y tecnología, nuestra solución está diseñada para mercados latinoamericanos donde la movilidad urbana presenta desafíos únicos.
            </motion.p>
            <motion.div 
              variants={itemVariants} 
              className="flex flex-wrap gap-4"
              transition={{ delay: 0.6 }}
            >
              <motion.div 
                whileHover={{ scale: 1.05, backgroundColor: "#f0f9ff" }} 
                className="flex items-center bg-gray-100 rounded-full px-5 py-3 shadow-sm border border-gray-200"
              >
                <span className="text-sm md:text-base text-movelo-blue font-medium">🚴 Repartidores independientes</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, backgroundColor: "#f0f9ff" }} 
                className="flex items-center bg-gray-100 rounded-full px-5 py-3 shadow-sm border border-gray-200"
              >
                <span className="text-sm md:text-base text-movelo-blue font-medium">⚡ Optimización de rutas</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, backgroundColor: "#f0f9ff" }} 
                className="flex items-center bg-gray-100 rounded-full px-5 py-3 shadow-sm border border-gray-200"
              >
                <span className="text-sm md:text-base text-movelo-blue font-medium">💰 Sin comisiones abusivas</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, backgroundColor: "#f0f9ff" }} 
                className="flex items-center bg-gray-100 rounded-full px-5 py-3 shadow-sm border border-gray-200"
              >
                <span className="text-sm md:text-base text-movelo-blue font-medium">📊 Analítica en tiempo real</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.7 }}
            className="relative h-[350px] md:h-[450px] w-full rounded-xl overflow-hidden shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-movelo-blue/10 to-movelo-blue/5 flex items-center justify-center">
              {/* Simplified app interface mockup */}
              <div className="relative w-[280px] md:w-[320px] h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-800">
                {/* App header */}
                <div className="bg-movelo-blue p-4">
                  <div className="flex justify-between items-center">
                    <div className="text-white font-bold">Movelo</div>
                    <div className="flex space-x-2">
                      <div className="w-4 h-4 rounded-full bg-movelo-yellow"></div>
                      <div className="w-4 h-4 rounded-full bg-movelo-lime"></div>
                    </div>
                  </div>
                </div>
                
                {/* App content */}
                <div className="p-3">
                  {/* Map view */}
                  <motion.div 
                    className="h-[180px] bg-gray-100 rounded-lg mb-3 overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {/* Simplified map */}
                    <div className="h-full w-full bg-gray-200 relative">
                      <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10,10 L90,10 L90,90 L10,90 Z" fill="none" stroke="#ddd" strokeWidth="0.5" />
                        <path d="M10,30 L90,30" stroke="#ddd" strokeWidth="0.5" />
                        <path d="M10,50 L90,50" stroke="#ddd" strokeWidth="0.5" />
                        <path d="M10,70 L90,70" stroke="#ddd" strokeWidth="0.5" />
                        <path d="M30,10 L30,90" stroke="#ddd" strokeWidth="0.5" />
                        <path d="M50,10 L50,90" stroke="#ddd" strokeWidth="0.5" />
                        <path d="M70,10 L70,90" stroke="#ddd" strokeWidth="0.5" />
                        
                        <motion.path 
                          d="M20,30 C40,40 60,20 80,40" 
                          stroke="#FFBE00" 
                          strokeWidth="2" 
                          strokeDasharray="2,2"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                        
                        <motion.circle 
                          cx="20" 
                          cy="30" 
                          r="3" 
                          fill="#003670"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ delay: 0.5 }}
                        />
                        
                        <motion.circle 
                          cx="80" 
                          cy="40" 
                          r="3" 
                          fill="#A9D800"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ delay: 1.5 }}
                        />
                      </svg>
                      
                      <motion.div 
                        className="absolute h-2 w-2 bg-movelo-yellow rounded-full"
                        style={{ top: '35%', left: '55%' }}
                        animate={isInView ? {
                          x: [0, 20, 30, 10, -10],
                          y: [0, -10, 5, 15, 0],
                        } : { x: 0, y: 0 }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      />
                    </div>
                  </motion.div>
                  
                  {/* Order information */}
                  <motion.div 
                    className="space-y-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </motion.div>
                  
                  <div className="mt-4">
                    <motion.div 
                      className="h-10 bg-movelo-yellow rounded-full mt-4 flex items-center justify-center text-movelo-blue font-bold text-sm"
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: 1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      Rastrear pedido
                    </motion.div>
                  </div>
                  
                  {/* Order items */}
                  <div className="mt-4">
                    <motion.div 
                      className="text-xs text-gray-500 mb-1"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 0.7 } : { opacity: 0 }}
                      transition={{ delay: 1.1 }}
                    >
                      Resumen de pedido
                    </motion.div>
                    <motion.div 
                      className="h-16 border border-gray-200 rounded-lg p-2 flex justify-between items-center"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ delay: 1.2 }}
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded bg-gray-200"></div>
                        <div className="ml-2">
                          <div className="h-3 w-20 bg-gray-300 rounded"></div>
                          <div className="h-3 w-12 bg-gray-200 rounded mt-1"></div>
                        </div>
                      </div>
                      <div className="text-xs font-medium text-movelo-blue">En camino</div>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Play button overlay */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center bg-black/30"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ backgroundColor: "rgba(0,0,0,0.4)" }}
              >
                <motion.div 
                  className="bg-movelo-blue/90 rounded-full p-6 cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="48" 
                    height="48" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="text-movelo-yellow"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      opacity: [1, 0.8, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </motion.svg>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
