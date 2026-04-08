import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Library, BookOpen, User, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-primary/10 px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-brand-cream shadow-lg">
            <BookOpen size={24} />
          </div>
          <span className="font-serif text-xl font-bold text-brand-primary hidden sm:block">
            Cổ Tích Việt
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Trang chủ</Link>
          <Link to="/library" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Thư viện</Link>
          <Link to="/collections" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Bộ sưu tập</Link>
          <Link to="/about" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Giới thiệu</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-600 hover:bg-brand-primary/10 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <Link to="/profile" className="hidden sm:flex items-center gap-2 bg-brand-primary text-brand-cream px-4 py-2 rounded-full font-medium hover:bg-brand-primary/90 transition-colors shadow-md">
            <User size={18} />
            <span>Cá nhân</span>
          </Link>
          <button className="md:hidden p-2 text-gray-600">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export const BottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Trang chủ', path: '/' },
    { icon: Library, label: 'Thư viện', path: '/library' },
    { icon: BookOpen, label: 'Bộ sưu tập', path: '/collections' },
    { icon: User, label: 'Cá nhân', path: '/profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-cream border-t border-brand-primary/10 px-4 py-2 z-50 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link 
            key={item.path} 
            to={item.path}
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive ? 'text-brand-primary' : 'text-gray-400'}`}
          >
            <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
            {isActive && (
              <motion.div 
                layoutId="bottomNavDot"
                className="w-1 h-1 bg-brand-primary rounded-full"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
};
