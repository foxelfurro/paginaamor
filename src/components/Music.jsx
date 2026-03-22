import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Music as MusicIcon, Maximize2, X } from 'lucide-react';

// Playlist con IDs de YouTube
const playlist = [
  { id: 1, title: 'Accidentally In Love', artist: 'Counting Crows', youtubeId: 'vnBec1gpXSM', duration: '3:08' },
  { id: 2, title: 'Close to you', artist: 'Carpenters', youtubeId: 'NpQRsXrduc8', duration: '3:43' },
  { id: 3, title: 'Algo Más', artist: 'La 5A Estación', youtubeId: 'P8cPhfgEm4M', duration: '4:22' },
  { id: 4, title: 'Sunny', artist: 'Luis Miguel', youtubeId: 'GMHnWtLjkoM' },
  { id: 5, title: 'Can`t Help Falling In Love', artist: 'Elvis Presley', youtubeId: 'vGJTaP6anOU' }
];

export default function Music() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [playerKey, setPlayerKey] = useState(0); // Forzar recarga del iframe
  const playerRef = useRef(null);

  // Detectar si es móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const currentTrack = playlist[currentSong];

  // Construir URL del vídeo con parámetros
  const getVideoUrl = (autoplay = false) => {
    const params = new URLSearchParams({
      autoplay: autoplay ? '1' : '0',
      controls: isMobile ? '1' : '0',      // En móvil mostrar controles nativos
      modestbranding: '1',
      rel: '0',
      showinfo: '0',
      playsinline: '1',                    // Importante para iOS
      enablejsapi: '1'
    });
    return `https://www.youtube.com/embed/${currentTrack.youtubeId}?${params.toString()}`;
  };

  // Manejar reproducción/pausa
  const togglePlay = () => {
    if (!isPlaying) {
      // Si no está sonando, forzar recarga con autoplay (requiere interacción)
      setPlayerKey(prev => prev + 1);
    }
    setIsPlaying(!isPlaying);
  };

  // Cambiar canción
  const nextSong = () => {
    setIsPlaying(false);
    setCurrentSong((prev) => (prev + 1) % playlist.length);
    setPlayerKey(prev => prev + 1); // Recargar iframe con nueva canción
  };

  const prevSong = () => {
    setIsPlaying(false);
    setCurrentSong((prev) => (prev - 1 + playlist.length) % playlist.length);
    setPlayerKey(prev => prev + 1);
  };

  const toggleExpand = () => setIsExpanded(!isExpanded);

  return (
    <>
      {/* Reproductor compacto */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-md mx-auto px-4 md:px-0"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-lg border border-vintage-light">
          <div className="flex items-center gap-3 md:gap-6">
            {/* Disco giratorio */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-vintage-green to-emerald-700 flex items-center justify-center shadow-inner relative flex-shrink-0"
            >
              <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-white/90 absolute"></div>
              <MusicIcon size={isMobile ? 18 : 24} className="text-white/80" />
            </motion.div>

            <div className="flex-1 min-w-0">
              <p className="font-serif text-base md:text-lg text-vintage-green font-bold truncate">
                {currentTrack.title}
              </p>
              <p className="text-xs md:text-sm text-vintage-brown truncate">
                {currentTrack.artist}
              </p>
              <p className="text-[10px] md:text-xs text-vintage-brown/60 mt-0.5 md:mt-1">
                {currentSong + 1} / {playlist.length}
              </p>

              <div className="flex items-center gap-3 md:gap-4 text-vintage-green mt-2 md:mt-4">
                <button
                  onClick={prevSong}
                  className="p-2 hover:text-emerald-800 transition-colors active:scale-95 touch-manipulation"
                  aria-label="Canción anterior"
                >
                  <SkipBack size={isMobile ? 18 : 20} fill="currentColor" />
                </button>
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 md:w-10 md:h-10 bg-vintage-green text-white rounded-full flex items-center justify-center hover:bg-emerald-800 transition-all shadow-md active:scale-95 touch-manipulation"
                  aria-label={isPlaying ? "Pausar" : "Reproducir"}
                >
                  {isPlaying ? <Pause size={isMobile ? 16 : 18} /> : <Play size={isMobile ? 16 : 18} className="ml-0.5" />}
                </button>
                <button
                  onClick={nextSong}
                  className="p-2 hover:text-emerald-800 transition-colors active:scale-95 touch-manipulation"
                  aria-label="Siguiente canción"
                >
                  <SkipForward size={isMobile ? 18 : 20} fill="currentColor" />
                </button>
                <button
                  onClick={toggleExpand}
                  className="p-2 hover:text-emerald-800 transition-colors ml-auto active:scale-95 touch-manipulation"
                  aria-label="Expandir reproductor"
                >
                  <Maximize2 size={isMobile ? 14 : 16} />
                </button>
              </div>
            </div>
          </div>

          {/* Reproductor visible (mini) para que el audio funcione en móvil */}
          <div className="mt-3 h-0 overflow-hidden md:h-auto md:mt-4">
            <iframe
              key={playerKey}
              ref={playerRef}
              src={getVideoUrl(isPlaying)}
              title={currentTrack.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-12 md:h-20 rounded-lg"
            />
          </div>
        </div>
      </motion.section>

      {/* Modal expandido para móvil */}
      <AnimatePresence>
        {isExpanded && (
          <ExpandedPlayerMobile
            song={currentTrack}
            isPlaying={isPlaying}
            onClose={toggleExpand}
            onPlay={togglePlay}
            onNext={nextSong}
            onPrev={prevSong}
            totalSongs={playlist.length}
            currentIndex={currentSong}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// Componente optimizado para móvil (pantalla completa)
function ExpandedPlayerMobile({ song, isPlaying, onClose, onPlay, onNext, onPrev, totalSongs, currentIndex }) {
  const videoUrl = `https://www.youtube.com/embed/${song.youtubeId}?autoplay=${isPlaying ? '1' : '0'}&controls=1&modestbranding=1&rel=0&playsinline=1`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col"
      onClick={onClose}
    >
      {/* Video en pantalla completa */}
      <div className="flex-1 bg-black">
        <iframe
          src={videoUrl}
          title={song.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>

      {/* Controles inferiores estilo móvil */}
      <div className="bg-white/95 backdrop-blur-lg p-4 safe-area-bottom">
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-serif text-lg font-bold text-vintage-green truncate">
              {song.title}
            </h3>
            <p className="text-sm text-vintage-brown truncate">
              {song.artist}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-gray-100 rounded-full active:bg-gray-200"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-xs text-vintage-brown/60 text-center mb-4">
          {currentIndex + 1} de {totalSongs}
        </p>

        <div className="flex items-center justify-center gap-8">
          <button
            onClick={onPrev}
            className="p-3 active:scale-95 touch-manipulation transition-transform"
            aria-label="Anterior"
          >
            <SkipBack size={28} fill="currentColor" />
          </button>
          <button
            onClick={onPlay}
            className="w-14 h-14 bg-vintage-green text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 touch-manipulation transition-transform"
            aria-label={isPlaying ? "Pausar" : "Reproducir"}
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
          </button>
          <button
            onClick={onNext}
            className="p-3 active:scale-95 touch-manipulation transition-transform"
            aria-label="Siguiente"
          >
            <SkipForward size={28} fill="currentColor" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
