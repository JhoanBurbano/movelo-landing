'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

type BenefitProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  color: string;
};

function BenefitCard({ icon, title, description, delay, color }: BenefitProps) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }}
      className="bg-white p-8 rounded-xl shadow-lg transition duration-300 border-t-4 h-full"
      style={{ borderColor: color }}
    >
      <div className="flex justify-center items-center w-16 h-16 mb-6 mx-auto rounded-full bg-gray-50" style={{ color }}>        
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4 text-movelo-blue text-center">{title}</h3>
      <p className="text-gray-600 text-center leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function Benefits() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  
  const benefits = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <motion.path 
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
            strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.2, duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      ),
      title: 'Ruta optimizada en tiempo real',
      description: 'Utilizamos algoritmos avanzados que optimizan las rutas de entrega para reducir hasta un 30% los tiempos y costos, asegurando la máxima eficiencia en cada trayecto.',
      delay: 0.2,
      color: '#003670', // movelo-blue
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <motion.path 
            d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"
            strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      ),
      title: 'Web + App multiplataforma',
      description: 'Acceso fácil desde cualquier dispositivo con una experiencia de usuario consistente. Sin necesidad de descargar aplicaciones de tiendas digitales ni procesos complicados de instalación.',
      delay: 0.4,
      color: '#FFBE00', // movelo-yellow
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <motion.path 
            d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"
            strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.6, duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      ),
      title: 'Notificaciones por WhatsApp',
      description: 'Comunicación directa con tus clientes a través de la app que ya usan a diario. Envío automático de actualizaciones de estado, ubicación del repartidor y tiempo estimado de llegada.',
      delay: 0.6,
      color: '#A9D800', // movelo-lime
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <motion.path 
            d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
            strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      ),
      title: 'Analítica detallada',
      description: 'Panel de control en tiempo real con métricas clave sobre tus entregas, rendimiento de repartidores, y satisfacción de clientes. Obtén insights accionables para optimizar tu negocio.',
      delay: 0.8,
      color: '#003670', // movelo-blue
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-movelo-blue">Beneficios <span className="text-movelo-yellow">clave</span></h2>
          <motion.div 
            className="w-24 h-1 bg-movelo-yellow mx-auto mb-8"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          ></motion.div>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Tecnología diseñada para hacer tu negocio más eficiente y tus entregas más confiables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              delay={benefit.delay}
              color={benefit.color}
            />
          ))}
        </div>
        
        <motion.div
          className="mt-16 bg-movelo-blue/10 rounded-2xl p-8 border border-movelo-blue/20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 md:space-x-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-movelo-blue mb-2">¿Quieres saber más?</h3>
              <p className="text-gray-600">Descubre cómo Movelo puede adaptarse a las necesidades específicas de tu negocio</p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary px-6 py-3 text-lg font-medium"
            >
              Solicitar demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
