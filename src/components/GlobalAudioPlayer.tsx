import React from 'react';
import { Play, Pause, SkipBack, SkipForward, X, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAudio } from '../context/AudioContext';
import { Link } from 'react-router-dom';

export const GlobalAudioPlayer = () => {
  const { currentStory, isPlaying, togglePlay, progress, duration, seek } = useAudio();

  if (!currentStory) return null;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50 bg-brand-primary text-brand-cream border-t border-white/10 shadow-2xl"
      >
        {/* Progress Bar */}
        <div 
          className="absolute top-0 left-0 right-0 h-1 bg-white/10 cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = x / rect.width;
            seek(percentage * duration);
          }}
        >
          <div 
            className="h-full bg-brand-accent transition-all duration-100"
            style={{ width: `${(progress / (duration || 1)) * 100}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Link to={`/story/${currentStory.id}`} className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 hidden sm:block">
              <img src={currentStory.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </Link>
            <div className="min-w-0">
              <Link to={`/story/${currentStory.id}`} className="font-bold text-sm truncate block hover:underline">
                {currentStory.title}
              </Link>
              <p className="text-[10px] opacity-70 truncate">{currentStory.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-4">
              <button className="text-white/60 hover:text-white transition-colors">
                <SkipBack size={20} />
              </button>
              <button 
                onClick={togglePlay}
                className="w-10 h-10 bg-white text-brand-primary rounded-full flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <SkipForward size={20} />
              </button>
            </div>

            <div className="md:hidden">
              <button 
                onClick={togglePlay}
                className="w-10 h-10 bg-white text-brand-primary rounded-full flex items-center justify-center"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-3 text-xs font-medium opacity-70">
              <span>{formatTime(progress)}</span>
              <span>/</span>
              <span>{formatTime(duration || 0)}</span>
            </div>
          </div>

          <div className="flex-1 flex justify-end items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-white/60">
              <Volume2 size={18} />
              <div className="w-20 h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-2/3" />
              </div>
            </div>
            <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
