'use client';

import { motion, useAnimation } from 'framer-motion';
import Link from 'next/link';
import { useEffect } from 'react';
import dynamic from 'next/dynamic';

// Import the 3D Map component with client-side only rendering and no SSR
const MoveloMapCanvas = dynamic(
  () => import('@/components/3d/MoveloMap'),
  { ssr: false }
);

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
          {/* Left content - Text */}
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

            {/* CTA Buttons */}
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

          {/* Right content - 3D Map Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8,
              delay: 0.3,
              type: "spring",
              stiffness: 100
            }}
            className="relative w-full"
          >
            {/* Professional Three.js 3D Map Visualization */}
            <div className="h-[500px] w-full rounded-2xl border border-movelo-blue/50 shadow-xl bg-movelo-blue" style={{ overflow: 'hidden' }}>
              {/* Rendering the 3D map directly without nesting and with full dimensions */}
              <MoveloMapCanvas />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
