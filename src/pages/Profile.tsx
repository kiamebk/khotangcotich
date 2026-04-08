import React from 'react';
import { User, Settings, Heart, History, LogOut, ChevronRight, Bell, Shield, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

const Profile = () => {
  const menuItems = [
    { icon: Heart, label: 'Truyện đã thích', count: '12' },
    { icon: History, label: 'Lịch sử đọc', count: '24' },
    { icon: Bell, label: 'Thông báo', count: '2' },
    { icon: Shield, label: 'Quyền riêng tư', count: null },
    { icon: HelpCircle, label: 'Trợ giúp & Hỗ trợ', count: null },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-12 bg-gray-50">
      {/* Profile Header */}
      <div className="bg-brand-primary text-brand-cream pt-20 pb-32 px-4 md:px-8 relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full border-4 border-white/20 p-1">
              <img 
                src="https://picsum.photos/seed/avatar/200/200" 
                alt="User Avatar" 
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <button className="absolute bottom-1 right-1 w-8 h-8 bg-brand-accent text-white rounded-full flex items-center justify-center shadow-lg border-2 border-brand-primary">
              <Settings size={16} />
            </button>
          </div>
          <h1 className="text-3xl font-bold mb-2">Người Yêu Cổ Tích</h1>
          <p className="text-brand-cream/70 mb-6">Thành viên từ tháng 4, 2026</p>
          
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
              <span className="font-bold">128</span> <span className="text-xs opacity-70">Điểm tích lũy</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
              <span className="font-bold">Hạng</span> <span className="text-xs opacity-70">Mầm Non</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-16 relative z-20">
        {/* Stats Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 grid grid-cols-3 gap-4 mb-8">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">45</p>
            <p className="text-xs text-gray-400 font-medium uppercase">Đã đọc</p>
          </div>
          <div className="text-center border-x border-gray-100">
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-400 font-medium uppercase">Yêu thích</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">8h</p>
            <p className="text-xs text-gray-400 font-medium uppercase">Thời gian</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          {menuItems.map((item, idx) => (
            <button 
              key={item.label}
              className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors ${
                idx !== menuItems.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500">
                  <item.icon size={20} />
                </div>
                <span className="font-bold text-gray-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count && (
                  <span className="bg-brand-primary/10 text-brand-primary text-xs font-bold px-2 py-1 rounded-full">
                    {item.count}
                  </span>
                )}
                <ChevronRight size={18} className="text-gray-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button className="w-full bg-white text-red-500 font-bold py-5 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center gap-2 hover:bg-red-50 transition-colors mb-20">
          <LogOut size={20} />
          Đăng xuất
        </button>
      </div>
    </div>
  );
};

export default Profile;
