'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import CountUp from 'react-countup';

type MetricItemProps = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  delay: number;
};

function MetricItem({ value, label, prefix = '', suffix = '', delay }: MetricItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: "-50px" });
  
  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay * 500);
      
      return () => clearTimeout(timer);
    }
  }, [delay, isInView]);

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
      transition={{ duration: 0.7, delay: delay * 0.3 }}
      className="p-8 bg-white rounded-2xl shadow-lg text-center relative overflow-hidden group hover:shadow-xl transition-all duration-500"
    >
      <motion.div 
        className="absolute top-0 left-0 w-full h-1" 
        style={{ background: `linear-gradient(90deg, var(--movelo-yellow) 0%, var(--movelo-lime) 100%)` }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, delay: delay * 0.5 }}
      />
      
      <motion.div
        animate={isInView ? {
          opacity: [0.3, 0.8, 0.3],
        } : { opacity: 0 }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -right-12 -bottom-12 w-28 h-28 rounded-full bg-gradient-to-br from-movelo-yellow/10 to-movelo-blue/10"
      />
      
      <h3 className="text-4xl md:text-6xl font-bold text-movelo-blue mb-3 relative">
        <span className="inline-block">
          {prefix}
          {isVisible && <CountUp end={value} duration={2.5} separator="," />}
          {suffix}
        </span>
      </h3>
      <p className="text-gray-600 text-lg">{label}</p>
    </motion.div>
  );
}

export default function Metrics() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  
  const metrics = [
    {
      value: 45,
      label: "Comercios registrados",
      prefix: "+",
      suffix: "",
      delay: 0.1,
    },
    {
      value: 1200,
      label: "Pedidos entregados",
      prefix: "+",
      suffix: "",
      delay: 0.2,
    },
    {
      value: 17,
      label: "Tiempo promedio de entrega",
      prefix: "",
      suffix: " min",
      delay: 0.3,
    },
    {
      value: 80,
      label: "Domiciliarios activos",
      prefix: "+",
      suffix: "",
      delay: 0.4,
    },
  ];

  return (
    <section id="metrics" className="py-24 bg-movelo-blue relative overflow-hidden" ref={sectionRef}>
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10 overflow-hidden">
        <motion.div 
          className="w-full h-full grid grid-cols-12 grid-rows-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {Array(72).fill(0).map((_, i) => (
            <motion.div 
              key={i} 
              className="border-[0.5px] border-white"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: i % 10 * 0.02 }}
            />
          ))}
        </motion.div>
      </div>
      
      {/* Floating shapes */}
      <motion.div 
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white opacity-5"
        animate={{
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-white opacity-5"
        animate={{
          y: [0, -40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Métricas y <span className="text-movelo-yellow">tracción</span></h2>
          <motion.div 
            className="w-24 h-1 bg-movelo-yellow mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-lg md:text-xl text-movelo-gray max-w-3xl mx-auto leading-relaxed">
            Estos números representan nuestro crecimiento y la confianza que los negocios y repartidores han depositado en nuestra plataforma.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <MetricItem
              key={index}
              value={metric.value}
              label={metric.label}
              prefix={metric.prefix}
              suffix={metric.suffix}
              delay={metric.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
