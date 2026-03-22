import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Counter() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    // Configura aquí la fecha de inicio de su relación
    const startDate = new Date('2026-01-22T00:00:00');

    const updateCounter = () => {
      const now = new Date();
      const difference = now - startDate;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);

      setTimeLeft({ days, hours, minutes });
    };

    const timer = setInterval(updateCounter, 60000); // Actualiza cada minuto
    updateCounter(); // Llamada inicial

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="text-center"
    >
      <h2 className="text-3xl font-serif text-vintage-green mb-8">Nuestro Tiempo</h2>
      <div className="flex justify-center gap-4 md:gap-8">
        {[
          { label: 'Días', value: timeLeft.days },
          { label: 'Horas', value: timeLeft.hours },
          { label: 'Minutos', value: timeLeft.minutes }
        ].map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-vintage-light w-28 md:w-32">
            <span className="block text-4xl font-serif text-vintage-green mb-2">{item.value}</span>
            <span className="text-sm text-vintage-brown font-medium uppercase tracking-wider">{item.label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}