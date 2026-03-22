import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RotateCcw, ChevronDown } from 'lucide-react';

const letterContent = `Mi amor 💛🐛⭐️

Hoy cumplimos 2 meses y la neta solo quiero decirte gracias por todo. Puede q no sea muchísimo tiempo, pero para mí ha sido algo bien bonito y especial.

Gracias por cada salida, por todo el tiempo q pasas conmigo, pq aunque sean cosas simples se sienten diferentes estando contigo. Me encanta estar contigo, reírnos y todo lo q hacemos juntos.

También quiero agradecerte por tu esfuerzo, pq sé q a veces no es fácil pero aún así sigues ahí, dándolo todo y estando para mí, y eso lo valoro muchísimo.

Tus flores me hacen sentir súper especial, en serio me encantan, y más pq vienen de ti. Y nuestras llamadas en las noches son de mis momentos favoritos del día, me gusta mucho escucharte y sentirte cerquita aunque no estemos juntos.

Y pues… te amo mucho. En estos 2 meses he sentido cosas bien bonitas contigo y me haces muy feliz. Me encanta compartir mi tiempo contigo y tenerte en mi vida.

Gracias por todo, por ser tú y por elegirme.

Te amo 🤍`;

export default function Letter() {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const startTyping = () => {
    setText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      setText(letterContent.slice(0, i + 1));
      i++;
      if (i === letterContent.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 35);
  };

  useEffect(() => {
    if (isInView && text === '') startTyping();
  }, [isInView]);

  // Efecto para que el scroll baje automáticamente mientras se escribe
  useEffect(() => {
    if (isTyping && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [text, isTyping]);

  return (
    <motion.section 
      ref={sectionRef}
      className="w-full max-w-2xl bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-vintage-light/50 flex flex-col"
      style={{ maxHeight: '75dvh' }} // Limitamos la altura para que no invada otras secciones
    >
      <h2 className="text-2xl font-serif text-vintage-green mb-6 text-center shrink-0">
        Una carrta para ti
      </h2>
      
      {/* Contenedor del texto con scroll independiente */}
      <div 
        ref={scrollContainerRef}
        className="overflow-y-auto flex-1 pr-2 custom-scrollbar relative"
        style={{ overscrollBehavior: 'contain' }} // Evita que el scroll afecte al padre (Snap)
      >
        <p className="font-serif text-lg leading-relaxed text-stone-700 whitespace-pre-wrap italic">
          {text}
          {isTyping && <span className="inline-block w-2 h-5 bg-vintage-green ml-1 animate-pulse" />}
        </p>
      </div>

      {/* Indicador visual de que hay más texto abajo (solo si no se está escribiendo) */}
      {!isTyping && text.length === letterContent.length && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex justify-center mt-2 text-vintage-brown/40"
        >
          <ChevronDown size={20} />
        </motion.div>
      )}

      {/* Botón de reinicio */}
      {!isTyping && text.length === letterContent.length && (
        <button
          onClick={startTyping}
          className="mt-4 flex items-center justify-center gap-2 text-vintage-brown hover:text-vintage-green transition-colors text-[10px] uppercase tracking-widest font-bold shrink-0"
        >
          <RotateCcw size={14} /> Volver a leer
        </button>
      )}
    </motion.section>
  );
}