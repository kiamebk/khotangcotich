import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Play, Pause, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { Story } from '../types';
import { useAudio } from '../context/AudioContext';

interface StoryCardProps {
  story: Story;
}

export const StoryCard: React.FC<StoryCardProps> = ({ story }) => {
  const { playStory, currentStory, isPlaying } = useAudio();
  const isThisStoryPlaying = currentStory?.id === story.id && isPlaying;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-primary/5"
    >
      <div className="block relative aspect-[4/3] overflow-hidden">
        <Link to={`/story/${story.id}`}>
          <img 
            src={story.imageUrl} 
            alt={story.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </Link>
        <div className="absolute top-3 left-3">
          <span className="bg-brand-primary/90 text-brand-cream text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md backdrop-blur-sm">
            {story.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 backdrop-blur-[2px]">
          <button 
            onClick={(e) => {
              e.preventDefault();
              playStory(story);
            }}
            className="w-10 h-10 bg-brand-accent text-white rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform"
          >
            {isThisStoryPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <Link to={`/story/${story.id}`}>
          <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-brand-primary transition-colors line-clamp-1">
            {story.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mt-2 line-clamp-2 leading-relaxed">
          {story.summary}
        </p>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Clock size={14} />
            <span>{story.duration}</span>
          </div>
          <Link 
            to={`/story/${story.id}`}
            className="flex items-center gap-1 text-brand-primary text-xs font-bold hover:underline"
          >
            <BookOpen size={14} />
            <span>Đọc ngay</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
