import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Music as MusicIcon, Maximize2 } from 'lucide-react';

// Playlist con IDs de YouTube
const playlist = [
  { 
    id: 1, 
    title: 'Accidentally In Love', 
    artist: 'Counting Crows',
    youtubeId: 'vnBec1gpXSM', // Reemplaza con el ID real de YouTube
    duration: '3:08'
  },
  { 
    id: 2, 
    title: 'Close to you', 
    artist: 'Carpenters',
    youtubeId: 'NpQRsXrduc8', // Reemplaza con el ID real
    duration: '3:43'
  },
  { 
    id: 3, 
    title: 'Algo Más', 
    artist: 'La 5A Estación',
    youtubeId: 'P8cPhfgEm4M', // Reemplaza con el ID real
    duration: '4:22'
  },
  { 
    id: 4, 
    title: 'Sunny', 
    artist: 'Luis Miguel',
    youtubeId: 'GMHnWtLjkoM'
  },
  { 
    id: 5, 
    title: 'Can`t Help Falling In Love', 
    artist: 'Elvis Presley',
    youtubeId: 'vGJTaP6anOU'
  }
];


export default function Music() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const playerRef = useRef(null);

  // Función para obtener la URL del video
  const getVideoUrl = () => {
    const videoId = playlist[currentSong].youtubeId;
    const params = new URLSearchParams({
      autoplay: isPlaying ? '1' : '0',
      controls: '0',
      modestbranding: '1',
      rel: '0',
      showinfo: '0',
      enablejsapi: '1'
    });
    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextSong = () => {
    setIsPlaying(false);
    setCurrentSong((prev) => (prev + 1) % playlist.length);
    setTimeout(() => setIsPlaying(true), 100);
  };
  
  const prevSong = () => {
    setIsPlaying(false);
    setCurrentSong((prev) => (prev - 1 + playlist.length) % playlist.length);
    setTimeout(() => setIsPlaying(true), 100);
  };

  const toggleExpand = () => setIsExpanded(!isExpanded);

  return (
    <>
      {/* Reproductor principal */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-md mx-auto"
      >
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-vintage-light">
          {/* Disco giratorio y controles */}
          <div className="flex items-center gap-6">
            <motion.div 
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-vintage-green to-emerald-700 flex items-center justify-center shadow-inner relative flex-shrink-0"
            >
              <div className="w-6 h-6 rounded-full bg-white/90 absolute"></div>
              <MusicIcon size={24} className="text-white/80" />
            </motion.div>

            <div className="flex-1">
              <p className="font-serif text-lg text-vintage-green font-bold truncate">
                {playlist[currentSong].title}
              </p>
              <p className="text-sm text-vintage-brown mb-4 truncate">
                {playlist[currentSong].artist}
              </p>

              <div className="flex items-center gap-4 text-vintage-green">
                <button 
                  onClick={prevSong} 
                  className="hover:text-emerald-800 transition-colors"
                  aria-label="Canción anterior"
                >
                  <SkipBack size={20} fill="currentColor" />
                </button>
                <button 
                  onClick={togglePlay} 
                  className="w-10 h-10 bg-vintage-green text-white rounded-full flex items-center justify-center hover:bg-emerald-800 transition-all shadow-md"
                  aria-label={isPlaying ? "Pausar" : "Reproducir"}
                >
                  {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                </button>
                <button 
                  onClick={nextSong} 
                  className="hover:text-emerald-800 transition-colors"
                  aria-label="Siguiente canción"
                >
                  <SkipForward size={20} fill="currentColor" />
                </button>
                <button 
                  onClick={toggleExpand}
                  className="hover:text-emerald-800 transition-colors ml-auto"
                  aria-label="Expandir reproductor"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Reproductor de YouTube oculto pero activo */}
          <div className="h-0 overflow-hidden">
            <iframe
              ref={playerRef}
              src={getVideoUrl()}
              title={playlist[currentSong].title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </motion.section>

      {/* Modal expandido con video */}
      {isExpanded && (
        <ExpandedPlayer 
          song={playlist[currentSong]} 
          isPlaying={isPlaying}
          onClose={toggleExpand}
          onPlay={togglePlay}
        />
      )}
    </>
  );
}

// Componente del reproductor expandido
function ExpandedPlayer({ song, isPlaying, onClose, onPlay }) {
  const videoUrl = `https://www.youtube.com/embed/${song.youtubeId}?autoplay=${isPlaying ? '1' : '0'}&controls=1&modestbranding=1&rel=0`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="relative w-full max-w-4xl bg-black rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 bg-black/50 rounded-full p-2"
        >
          ✕
        </button>
        
        <div className="aspect-video">
          <iframe
            src={videoUrl}
            title={song.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        
        <div className="p-4 bg-white">
          <h3 className="font-serif text-xl text-vintage-green font-bold">{song.title}</h3>
          <p className="text-vintage-brown">{song.artist}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}