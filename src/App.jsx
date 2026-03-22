import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Landing from './components/Landing';
import Counter from './components/Counter';
import Gallery from './components/Gallery';
import Letter from './components/Letter';
import Music from './components/Music';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Barra de progreso minimalista
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
  
    <div className="bg-vintage-beige selection:bg-vintage-green/10 selection:text-vintage-green">
      {/* Grano de película/papel sutil para textura */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] z-0"></div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <Landing key="landing" onOpen={() => setIsOpen(true)} />
          ) : (
            <motion.main
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth"
            >
              {/* Indicador de progreso lateral derecho (estilo premium) */}
              <motion.div
                className="fixed right-0 top-0 bottom-0 w-1.5 bg-vintage-green/20 origin-top z-50"
                style={{ scaleY: scrollYProgress }}
              />

              {/* SECCIÓN 1: CONTADOR */}
              <SectionWrapper>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1 }}
                  className="h-[100dvh] w-full max-w-3xl"
                >
                  <Counter />
                </motion.div>
              </SectionWrapper>

              {/* SECCIÓN 2: GALERÍA */}
              <SectionWrapper>
                <div className="h-[100dvh] w-full max-w-5xl px-4">
                  <Gallery />
                </div>
              </SectionWrapper>

              {/* SECCIÓN 3: CARTA */}
              <SectionWrapper bg="bg-white/30">
                <div className="h-[100dvh] w-full max-w-2xl px-6">
                  <Letter />
                </div>
              </SectionWrapper>

              {/* SECCIÓN 4: MÚSICA & CIERRE */}
              <SectionWrapper>
                <div className="h-[100dvh] w-full max-w-md px-6 flex flex-col items-center gap-12">
                  <Music />
                  <footer className="text-center space-y-2 opacity-60">
                    <p className="font-serif italic text-vintage-brown">Gracias por estos 2 meses</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] font-sans">2026 • QLatte</p>
                  </footer>
                </div>
              </SectionWrapper>
            </motion.main>
          )}
        </AnimatePresence>
    </div>
  );
}

/**
 * Wrapper para estandarizar el espacio y el comportamiento de scroll
 * overflow-hidden asegura que cualquier contenido que se salga quede contenido dentro de su propia sección
 */
function SectionWrapper({ children, bg = "" }) {
  return (
    <section className={`h-[100dvh] w-full flex items-center justify-center snap-start snap-always py-20 overflow-hidden ${bg}`}>
      <div className="flex flex-col items-center justify-center w-full h-full">
        {children}
      </div>
    </section>
  );
}