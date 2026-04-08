import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Sparkles, BookOpen, Music, Headphones } from 'lucide-react';
import { motion } from 'motion/react';
import { stories } from '../data/stories';
import { StoryCard } from '../components/StoryCard';
import { useAudio } from '../context/AudioContext';
import { Pause } from 'lucide-react';

const Home = () => {
  const { playStory, currentStory, isPlaying, togglePlay } = useAudio();
  const featuredStory = stories.find(s => s.id === 'son-tinh-thuy-tinh') || stories[0];
  const recentStories = stories.slice(0, 4);
  const audioStories = stories.filter(s => s.audioUrl).slice(0, 3);

  const isFeaturedPlaying = currentStory?.id === featuredStory.id && isPlaying;

  return (
    <div className="pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={featuredStory.imageUrl} 
            alt={featuredStory.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 text-brand-accent mb-4">
              <Sparkles size={20} />
              <span className="uppercase tracking-[0.2em] font-bold text-sm">Truyện nổi bật</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {featuredStory.title}
            </h1>
            <p className="text-gray-200 text-lg mb-8 line-clamp-3 leading-relaxed">
              {featuredStory.summary}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to={`/story/${featuredStory.id}`}
                className="bg-brand-primary text-brand-cream px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-brand-primary/90 transition-all shadow-xl hover:scale-105"
              >
                <BookOpen size={20} />
                Đọc truyện
              </Link>
              <button 
                onClick={() => currentStory?.id === featuredStory.id ? togglePlay() : playStory(featuredStory)}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-white/20 transition-all"
              >
                {isFeaturedPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                {isFeaturedPlaying ? 'Tạm dừng' : 'Nghe Audio'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Quick Links */}
      <section className="py-12 bg-white border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Cổ tích', 'Truyền thuyết', 'Ngụ ngôn', 'Tất cả'].map((cat) => (
              <Link 
                key={cat}
                to="/library"
                className="flex flex-col items-center p-6 rounded-2xl bg-brand-cream/30 hover:bg-brand-primary hover:text-brand-cream transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mb-3 group-hover:bg-white/20">
                  <BookOpen size={24} className="text-brand-primary group-hover:text-brand-cream" />
                </div>
                <span className="font-bold text-sm">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Stories Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Truyện mới cập nhật</h2>
            <p className="text-gray-500">Khám phá những câu chuyện mới nhất trong kho tàng</p>
          </div>
          <Link to="/library" className="hidden sm:flex items-center gap-2 text-brand-primary font-bold hover:underline">
            Xem tất cả <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recentStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* Audio Stories Section */}
      <section className="py-20 bg-brand-secondary/5 paper-texture">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-brand-secondary mb-4">
                <Music size={20} />
                <span className="uppercase tracking-widest font-bold text-sm">Trải nghiệm âm thanh</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Lắng nghe những giai điệu cổ tích ngọt ngào
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Với giọng đọc truyền cảm và âm nhạc dân gian đặc sắc, mỗi câu chuyện sẽ đưa bạn vào một thế giới huyền ảo đầy màu sắc.
              </p>
              <Link to="/library" className="inline-flex bg-brand-secondary text-white px-8 py-4 rounded-full font-bold items-center gap-2 hover:bg-brand-secondary/90 transition-all shadow-lg">
                <Headphones size={20} />
                Khám phá Audio
              </Link>
            </div>
            
            <div className="flex-1 grid gap-4 w-full">
              {audioStories.map((story, idx) => {
                const isThisPlaying = currentStory?.id === story.id && isPlaying;
                return (
                  <motion.div 
                    key={story.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => currentStory?.id === story.id ? togglePlay() : playStory(story)}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-brand-primary/5 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={story.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{story.title}</h4>
                      <span className="text-xs text-gray-400">{story.duration} • Giọng đọc truyền cảm</span>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-brand-secondary/10 text-brand-secondary flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-colors">
                      {isThisPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-primary text-brand-cream py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen size={32} />
              <span className="font-serif text-2xl font-bold">Cổ Tích Việt Nam</span>
            </div>
            <p className="text-brand-cream/70 max-w-md leading-relaxed">
              Dự án bảo tồn và số hóa kho tàng văn học dân gian Việt Nam, mang những giá trị truyền thống đến gần hơn với thế hệ trẻ thông qua công nghệ hiện đại.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Liên kết</h4>
            <ul className="space-y-4 text-brand-cream/70">
              <li><Link to="/" className="hover:text-brand-accent transition-colors">Trang chủ</Link></li>
              <li><Link to="/library" className="hover:text-brand-accent transition-colors">Thư viện</Link></li>
              <li><Link to="/collections" className="hover:text-brand-accent transition-colors">Bộ sưu tập</Link></li>
              <li><Link to="/about" className="hover:text-brand-accent transition-colors">Về chúng tôi</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Theo dõi</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors cursor-pointer">
                <span className="font-bold">f</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors cursor-pointer">
                <span className="font-bold">y</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors cursor-pointer">
                <span className="font-bold">i</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/10 text-center text-brand-cream/40 text-sm">
          © 2026 Kho Tàng Cổ Tích Việt Nam. Tất cả quyền được bảo lưu.
        </div>
      </footer>
    </div>
  );
};

export default Home;
