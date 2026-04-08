import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Bookmark, 
  Share2, 
  Type, 
  Moon, 
  Sun,
  Volume2,
  Clock,
  Heart,
  BookOpen
} from 'lucide-react';
import { motion } from 'motion/react';
import { stories } from '../data/stories';
import { useAudio } from '../context/AudioContext';

const StoryDetail = () => {
  const { id } = useParams();
  const story = stories.find(s => s.id === id);
  const { currentStory, isPlaying, togglePlay, playStory, progress, duration, seek } = useAudio();
  
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const isThisStoryPlaying = currentStory?.id === story?.id;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!story) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Không tìm thấy truyện</h2>
        <Link to="/library" className="text-brand-primary font-bold flex items-center gap-2">
          <ArrowLeft size={20} /> Quay lại thư viện
        </Link>
      </div>
    );
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const fontSizeClass = {
    sm: 'text-base leading-relaxed',
    md: 'text-lg leading-loose',
    lg: 'text-xl leading-[2]'
  }[fontSize];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-brand-cream text-gray-900'}`}>
      {/* Top Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b px-4 py-3 transition-colors ${
        isDarkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-brand-cream/80 border-brand-primary/10'
      }`}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/library" className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <div className="flex-1 px-4 text-center">
            <h1 className="font-serif font-bold text-lg truncate">{story.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <Bookmark size={20} />
            </button>
            <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Story Header */}
        <div className="text-center mb-12">
          <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
            {story.category}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {story.title}
          </h2>
          <div className="flex items-center justify-center gap-6 text-gray-500 text-sm mb-8">
            <div className="flex items-center gap-1.5">
              <Clock size={16} />
              <span>{story.duration} đọc</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart size={16} className="text-red-500" />
              <span>1.2k yêu thích</span>
            </div>
          </div>
          
          <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl mb-12">
            <img 
              src={story.imageUrl} 
              alt={story.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Reading Controls */}
        <div className={`sticky top-20 z-30 mb-12 p-4 rounded-2xl shadow-sm border flex flex-wrap items-center justify-between gap-4 transition-colors ${
          isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-brand-primary/5'
        }`}>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => isThisStoryPlaying ? togglePlay() : playStory(story)}
              className="w-12 h-12 bg-brand-primary text-brand-cream rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
            >
              {(isThisStoryPlaying && isPlaying) ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Audio Player</p>
              <div className="flex items-center gap-3">
                <div 
                  className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    if (!isThisStoryPlaying) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const percentage = x / rect.width;
                    seek(percentage * duration);
                  }}
                >
                  <div 
                    className="h-full bg-brand-primary transition-all duration-100" 
                    style={{ width: isThisStoryPlaying ? `${(progress / (duration || 1)) * 100}%` : '0%' }}
                  />
                </div>
                <span className="text-xs font-medium">
                  {isThisStoryPlaying ? `${formatTime(progress)} / ${formatTime(duration)}` : `0:00 / ${story.duration}`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setFontSize(fontSize === 'sm' ? 'md' : fontSize === 'md' ? 'lg' : 'sm')}
              className="p-2 hover:bg-black/5 rounded-lg transition-colors flex items-center gap-2"
            >
              <Type size={20} />
              <span className="text-xs font-bold uppercase">{fontSize}</span>
            </button>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 hover:bg-black/5 rounded-lg transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        {/* Story Content */}
        <article className={`paper-texture p-8 md:p-12 rounded-[2rem] shadow-inner border border-brand-primary/5 transition-colors ${
          isDarkMode ? 'bg-gray-800/50' : 'bg-brand-paper'
        }`}>
          <div className={`font-serif ${fontSizeClass} whitespace-pre-line`}>
            {story.content}
          </div>
          
          {/* Pull Quote Example */}
          <div className="my-12 py-8 border-y border-brand-primary/10 relative">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-paper px-4 text-brand-primary opacity-20">
              <BookOpen size={32} />
            </span>
            <p className="text-2xl md:text-3xl font-serif italic text-center text-brand-primary leading-relaxed">
              "Lòng nhân hậu luôn được đền đáp, cái thiện bao giờ cũng chiến thắng cái ác."
            </p>
          </div>

          <div className={`font-serif ${fontSizeClass} whitespace-pre-line`}>
            {/* Rest of content would go here */}
            Sau khi Tấm đem cá bống về nuôi, mỗi ngày Tấm đều dành cơm cho bống. Cám thấy lạ, liền rình xem Tấm làm gì. Cám về kể lại cho mẹ nghe. Mẹ Cám lập mưu lừa Tấm đi chăn trâu xa để ở nhà bắt bống ăn thịt...
          </div>
        </article>

        {/* Navigation */}
        <div className="mt-16 flex items-center justify-between">
          <button className="flex items-center gap-2 text-gray-500 hover:text-brand-primary transition-colors font-bold">
            <ArrowLeft size={20} /> Truyện trước
          </button>
          <button className="flex items-center gap-2 text-brand-primary hover:underline font-bold">
            Truyện tiếp theo <SkipForward size={20} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default StoryDetail;
