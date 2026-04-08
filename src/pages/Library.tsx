import React, { useState } from 'react';
import { Search, Filter, Grid, List as ListIcon, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { stories } from '../data/stories';
import { StoryCard } from '../components/StoryCard';
import { Category } from '../types';

const Library = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStories = stories.filter(story => {
    const matchesCategory = activeCategory === 'Tất cả' || story.category === activeCategory;
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          story.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: Category[] = ['Tất cả', 'Cổ tích', 'Truyền thuyết', 'Ngụ ngôn'];

  return (
    <div className="min-h-screen pb-20 md:pb-12">
      {/* Header */}
      <div className="bg-brand-primary text-brand-cream py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Thư Viện Cổ Tích</h1>
          <p className="text-brand-cream/80 max-w-2xl mx-auto text-lg">
            Khám phá hàng trăm câu chuyện dân gian được tuyển chọn kỹ lưỡng, phân loại theo từng thể loại đặc sắc.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Tìm kiếm câu chuyện..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-brand-primary text-brand-cream shadow-md' 
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2 border-l border-gray-100 pl-4">
            <button className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg">
              <Grid size={20} />
            </button>
            <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg">
              <ListIcon size={20} />
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mt-12 mb-8">
          <p className="text-gray-500">
            Hiển thị <span className="font-bold text-gray-900">{filteredStories.length}</span> kết quả
          </p>
          <div className="flex items-center gap-2 text-sm font-bold text-gray-700 cursor-pointer hover:text-brand-primary transition-colors">
            <span>Mới nhất</span>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredStories.map((story) => (
              <motion.div
                key={story.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <StoryCard story={story} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredStories.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Không tìm thấy kết quả</h3>
            <p className="text-gray-500">Thử tìm kiếm với từ khóa khác hoặc thay đổi bộ lọc.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;
