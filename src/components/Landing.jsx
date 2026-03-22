import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Landing({ onOpen }) {
  return (
    <motion.div 
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8 }}
      className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-vintage-beige to-vintage-light relative overflow-hidden"
    >
      {/* Estrellas/Destellos sutiles de fondo */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#A5A58D_1px,_transparent_1px)] [background-size:40px_40px]"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 text-center flex flex-col items-center"
      >
        <h1 className="text-5xl md:text-7xl font-serif text-vintage-green mb-6 italic">
          Para ti, Eric
        </h1>
        <p className="text-vintage-brown mb-12 text-lg md:text-xl font-light tracking-wide">
          Dos mesesotes juntos
        </p>

        <motion.button
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex items-center gap-3 bg-vintage-green text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-emerald-800 transition-all font-medium"
        >
          <span>Ábrelo</span>
          <Heart size={20} className="fill-current" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}