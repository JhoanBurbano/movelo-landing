'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PitchPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section for Investors */}
      <section className="pt-28 pb-16 bg-movelo-blue text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-movelo-yellow">
              Invierte en el futuro de la logística local
            </h1>
            <p className="text-xl text-movelo-gray mb-8">
              Movelo está transformando cómo los pequeños negocios entregan sus productos, 
              creando un ecosistema más eficiente y accesible para todos.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                href="#contact-form" 
                className="bg-movelo-yellow text-movelo-blue px-8 py-3 rounded-full font-bold text-lg inline-block"
              >
                Agendar una reunión
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Traction Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-3xl font-bold mb-4 text-movelo-blue">Tracción validada</h2>
              <div className="w-16 h-1 bg-movelo-yellow mb-6"></div>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-bold text-xl mb-2 text-movelo-blue">Crecimiento</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>+45 comercios registrados en 3 meses</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>+1.200 pedidos entregados</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>78% tasa de retención de comercios</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>+80 domiciliarios activos en la plataforma</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-bold text-xl mb-2 text-movelo-blue">Feedback de usuarios</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>94% de comercios satisfechos con el servicio</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>Tiempo promedio de entrega: 17 minutos</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-movelo-yellow mr-2">✓</span>
                      <span>89% de clientes finales valoran las notificaciones por WhatsApp</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="rounded-lg overflow-hidden h-[400px] bg-gray-200 flex items-center justify-center relative"
              >
                {/* Placeholder for app screenshots - would be replaced with actual images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-gray-500 text-lg">Capturas de la aplicación en funcionamiento</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Model Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-3xl font-bold mb-4 text-movelo-blue">Modelo de negocio</h2>
              <div className="w-16 h-1 bg-movelo-yellow mb-6"></div>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow"
              >
                <div className="text-3xl text-movelo-blue mb-4">💰</div>
                <h3 className="font-bold text-xl mb-3 text-movelo-blue">Modelo SaaS</h3>
                <p className="text-gray-600">
                  Suscripción mensual accesible para comercios con diferentes niveles según volumen de entregas.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow"
              >
                <div className="text-3xl text-movelo-blue mb-4">📊</div>
                <h3 className="font-bold text-xl mb-3 text-movelo-blue">Analytics como servicio</h3>
                <p className="text-gray-600">
                  Insights de comportamiento de clientes y optimización logística para mejorar operaciones.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow"
              >
                <div className="text-3xl text-movelo-blue mb-4">🌱</div>
                <h3 className="font-bold text-xl mb-3 text-movelo-blue">Expansión escalable</h3>
                <p className="text-gray-600">
                  Modelo probado inicialmente en 3 ciudades, con plan de expansión a 12 ciudades en próximos 18 meses.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form for Investors */}
      <section id="contact-form" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl font-bold mb-4 text-movelo-blue">¿Interesado en invertir?</h2>
              <div className="w-16 h-1 bg-movelo-yellow mx-auto mb-6"></div>
              <p className="text-gray-600">
                Completa el formulario para agendar una reunión con nuestro equipo y recibir nuestro deck de inversión.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 rounded-xl shadow"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nombre completo</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-movelo-yellow"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Correo electrónico</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-movelo-yellow"
                      placeholder="tu@correo.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-gray-700 font-medium mb-2">Empresa / Fondo</label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-movelo-yellow"
                    placeholder="Nombre de tu empresa o fondo"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Mensaje (opcional)</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-movelo-yellow"
                    placeholder="Cuéntanos un poco sobre tu interés en Movelo"
                  ></textarea>
                </div>
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-movelo-blue text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-opacity-90 transition"
                  >
                    Solicitar información
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
