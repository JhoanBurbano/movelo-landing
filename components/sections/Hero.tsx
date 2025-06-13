'use client';

import { motion, useAnimation } from 'framer-motion';
import Link from 'next/link';
import { useEffect } from 'react';

export default function Hero() {
  const mapControls = useAnimation();
  
  // Start map animations when component mounts
  useEffect(() => {
    mapControls.start({
      scale: [1, 1.05, 1],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
      }
    });
  }, [mapControls]);
  return (
    <section className="pt-24 pb-16 bg-movelo-blue text-white min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-lg"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <motion.span 
                  className="inline-block text-movelo-yellow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Entregas más rápidas,
                </motion.span> <br />
                <motion.span 
                  className="inline-block text-white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  negocios más libres.
                </motion.span>
              </h1>
              <p className="text-lg md:text-xl mb-8 text-movelo-gray">
                Conectamos pequeños comercios con repartidores cercanos, optimizamos rutas y reducimos costos de entrega.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4" 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="#cta" 
                  className="bg-movelo-yellow text-movelo-blue px-8 py-3 rounded-full font-bold text-lg inline-block text-center"
                >
                  Empieza gratis
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="#about"
                  className="border-2 border-movelo-gray text-movelo-gray px-8 py-3 rounded-full font-bold text-lg inline-block text-center hover:text-white hover:border-white transition"
                >
                  Descubre más
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8,
              delay: 0.3,
              type: "spring",
              stiffness: 100
            }}
            className="relative"
          >
            <div className="relative h-[450px] w-full">
              {/* Map animation with routes - enhanced visualization */}
              <div className="absolute inset-0 bg-movelo-blue/30 rounded-2xl overflow-hidden border border-movelo-blue/30 shadow-lg shadow-movelo-yellow/10">
                <motion.div
                  className="absolute w-full h-full rounded-2xl"
                  style={{
                    background: `radial-gradient(
                      circle at center,
                      rgba(169, 216, 0, 0.15) 0%,
                      rgba(169, 216, 0, 0.05) 40%,
                      rgba(0, 54, 112, 0) 70%
                    )`
                  }}
                  animate={mapControls}
                />
                
                {/* City grid representation - enhanced with blocks */}
                <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
                  {Array(100).fill(0).map((_, i) => {
                    const isSpecial = i % 11 === 0 || i % 13 === 0;
                    return (
                      <motion.div 
                        key={i} 
                        className={`border-[0.5px] ${isSpecial ? 'bg-movelo-lime/5' : 'border-movelo-lime/10'}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.005 }}
                      >
                        {isSpecial && (
                          <motion.div 
                            className="h-1 w-1 bg-movelo-lime/20 rounded-full m-auto"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1, 0] }}
                            transition={{ 
                              delay: i * 0.01, 
                              duration: 2, 
                              repeat: Infinity, 
                              repeatDelay: Math.random() * 5 + 2 
                            }}
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Enhanced animated delivery routes with trails */}
                <motion.div
                  className="absolute h-3 w-3 bg-movelo-yellow rounded-full left-1/4 top-1/4 shadow-md shadow-movelo-yellow/50"
                  animate={{
                    x: [0, 100, 150, 200],
                    y: [0, 50, 100, 150],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  <motion.div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-movelo-yellow/30"
                    animate={{ scale: [0, 1.5], opacity: [0.7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>
                
                <motion.div
                  className="absolute h-3 w-3 bg-movelo-lime rounded-full right-1/3 bottom-1/3 shadow-md shadow-movelo-lime/50"
                  animate={{
                    x: [0, -50, -100, -50, 0],
                    y: [0, 50, 0, -50, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                >
                  <motion.div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-movelo-lime/30"
                    animate={{ scale: [0, 1.5], opacity: [0.7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>
                
                {/* Additional delivery point */}
                <motion.div
                  className="absolute h-3 w-3 bg-white rounded-full left-2/3 top-2/3 shadow-md shadow-white/50"
                  animate={{
                    x: [0, 30, 60, 30, 0],
                    y: [0, -30, 0, 30, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                >
                  <motion.div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-white/30"
                    animate={{ scale: [0, 1.5], opacity: [0.7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>

                {/* Enhanced route paths */}
                <svg className="absolute inset-0 w-full h-full">
                  <motion.path
                    d="M100,100 C150,150 200,150 250,100"
                    stroke="#FFBE00"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "loop", repeatDelay: 1 }}
                  >
                    <motion.circle 
                      cx="100" cy="100" r="4" 
                      fill="#FFBE00" 
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.circle 
                      cx="250" cy="100" r="4" 
                      fill="#FFBE00" 
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    />
                  </motion.path>
                  
                  <motion.path
                    d="M300,200 C250,250 200,300 150,250"
                    stroke="#A9D800"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatType: "loop", repeatDelay: 1 }}
                  >
                    <motion.circle 
                      cx="300" cy="200" r="4" 
                      fill="#A9D800" 
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.circle 
                      cx="150" cy="250" r="4" 
                      fill="#A9D800" 
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    />
                  </motion.path>
                  
                  <motion.path
                    d="M180,350 C230,320 280,330 330,300"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ duration: 2.5, delay: 1, repeat: Infinity, repeatType: "loop", repeatDelay: 0.5 }}
                  >
                    <motion.circle 
                      cx="180" cy="350" r="4" 
                      fill="#FFFFFF" 
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.circle 
                      cx="330" cy="300" r="4" 
                      fill="#FFFFFF" 
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                    />
                  </motion.path>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
