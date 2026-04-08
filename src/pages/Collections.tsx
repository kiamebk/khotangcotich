import React from 'react';
import { BookOpen, Star, Heart, Bookmark, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { stories } from '../data/stories';
import { StoryCard } from '../components/StoryCard';

const Collections = () => {
  const categories = [
    { name: 'Cổ tích', count: stories.filter(s => s.category === 'Cổ tích').length, icon: Sparkles, color: 'bg-amber-100 text-amber-700' },
    { name: 'Truyền thuyết', count: stories.filter(s => s.category === 'Truyền thuyết').length, icon: Star, color: 'bg-blue-100 text-blue-700' },
    { name: 'Ngụ ngôn', count: stories.filter(s => s.category === 'Ngụ ngôn').length, icon: BookOpen, color: 'bg-emerald-100 text-emerald-700' },
  ];

  const featuredCollections = [
    { title: 'Truyện hay cho bé ngủ ngon', description: 'Những câu chuyện nhẹ nhàng, ý nghĩa giúp bé đi vào giấc ngủ dễ dàng hơn.', image: 'https://picsum.photos/seed/sleep/400/300' },
    { title: 'Bài học làm người', description: 'Tuyển tập những truyện ngụ ngôn mang tính giáo dục cao về đạo đức và lối sống.', image: 'https://picsum.photos/seed/lesson/400/300' },
    { title: 'Hào khí Việt Nam', description: 'Những truyền thuyết về các vị anh hùng dân tộc và lịch sử dựng nước, giữ nước.', image: 'https://picsum.photos/seed/history/400/300' },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-12">
      {/* Header */}
      <div className="bg-brand-secondary text-brand-cream py-16 px-4 md:px-8 paper-texture">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bộ Sưu Tập</h1>
          <p className="text-brand-cream/80 max-w-2xl text-lg">
            Khám phá những tuyển tập truyện được biên soạn theo chủ đề, giúp bạn dễ dàng tìm thấy câu chuyện phù hợp với tâm trạng.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {categories.map((cat) => (
            <motion.div 
              key={cat.name}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-brand-primary/5 flex items-center gap-4"
            >
              <div className={`w-14 h-14 rounded-xl ${cat.color} flex items-center justify-center`}>
                <cat.icon size={28} />
              </div>
              <div>
                <h3 className="font-bold text-xl text-gray-900">{cat.name}</h3>
                <p className="text-gray-500">{cat.count} câu chuyện</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Collections */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Tuyển tập chọn lọc</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {featuredCollections.map((col, idx) => (
            <motion.div 
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 shadow-md">
                <img src={col.image} alt={col.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-primary transition-colors">{col.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{col.description}</p>
              <div className="flex items-center gap-2 text-brand-primary font-bold text-sm">
                Khám phá ngay <ArrowRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* User Collections Placeholder */}
        <div className="bg-brand-cream/50 rounded-3xl p-8 md:p-12 border border-dashed border-brand-primary/20 text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Heart size={32} className="text-brand-primary" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Bộ sưu tập của bạn</h2>
          <p className="text-gray-600 max-w-md mx-auto mb-8">
            Đăng nhập để lưu lại những câu chuyện yêu thích và tạo bộ sưu tập riêng của chính mình.
          </p>
          <button className="bg-brand-primary text-brand-cream px-8 py-3 rounded-full font-bold hover:bg-brand-primary/90 transition-all shadow-lg">
            Đăng nhập ngay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Collections;
