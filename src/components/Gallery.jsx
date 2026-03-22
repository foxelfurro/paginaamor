import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown } from 'lucide-react';

const memories = [
  { id: 1, src: '/foto1.jpg', text: '' },
  { id: 2, src: '/foto2.jpg', text: '' },
  { id: 3, src: '/foto3.jpg', text: '' },
  { id: 4, src: '/foto4.jpg', text: '' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="w-full max-w-4xl flex flex-col items-center">
      <h2 className="text-3xl font-serif text-vintage-green mb-6 text-center shrink-0">
        Mis fotos favoritas de nosotros dos
      </h2>
      
      {/* Contenedor con altura limitada y scroll interno */}
      <div 
        className="w-full max-h-[70dvh] overflow-y-auto pr-2 custom-scrollbar grid grid-cols-2 md:grid-cols-4 gap-4 p-2"
        style={{ overscrollBehavior: 'contain' }}
      >
        {memories.map((mem, index) => (
          <motion.div
            key={mem.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedImage(mem)}
            className="cursor-pointer bg-white p-2 pb-6 shadow-md rounded-xl border border-vintage-light/50 shrink-0"
          >
            {/* Formato 9:16 forzado */}
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg">
              <img 
                src={mem.src} 
                alt={mem.text} 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
              />
            </div>
            <p className="text-center text-[10px] uppercase tracking-widest font-serif text-vintage-brown mt-3 truncate px-1">
              {mem.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Flecha indicadora para avisar que hay scroll */}
      <motion.div 
        animate={{ y: 10 }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-4 text-vintage-brown/30 md:hidden"
      >
        <ChevronDown size={20} />
      </motion.div>

      {/* Modal de Imagen Grande */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z- flex items-center justify-center p-4 bg-vintage-beige/95 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white p-2 pb-12 shadow-2xl rounded-2xl max-w-sm w-full relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)} 
                className="absolute top-4 right-4 p-1 bg-white/80 rounded-full text-vintage-green z-10"
              >
                <X size={20} />
              </button>
              <div className="aspect-[9/16] overflow-hidden rounded-xl">
                <img src={selectedImage.src} className="w-full h-full object-cover" alt="Recuerdo" />
              </div>
              <p className="text-center text-xl font-serif text-vintage-green mt-6 italic italic">
                {selectedImage.text}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}