import React from 'react';
import { BookOpen, Heart, Shield, Users, Mail, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <div className="min-h-screen pb-20 md:pb-12">
      {/* Hero Section */}
      <section className="bg-brand-primary text-brand-cream py-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Về Cổ Tích Việt Nam</h1>
            <p className="text-xl text-brand-cream/80 leading-relaxed">
              Sứ mệnh của chúng tôi là gìn giữ và lan tỏa những giá trị văn hóa dân gian quý báu của dân tộc thông qua nền tảng số hiện đại.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Câu chuyện của chúng tôi</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Kho tàng cổ tích Việt Nam không chỉ là những câu chuyện kể đêm khuya, mà còn là linh hồn, là bài học đạo đức và là niềm tự hào của bao thế hệ người Việt.
              </p>
              <p>
                Trong thời đại số, chúng tôi nhận thấy những giá trị này đang dần bị mai một. Chính vì vậy, dự án "Cổ Tích Việt" ra đời với mong muốn số hóa và làm mới những câu chuyện này, giúp chúng trở nên sống động và gần gũi hơn với trẻ em và người trẻ ngày nay.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/culture/800/800" alt="Văn hóa Việt" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-brand-accent p-6 rounded-2xl shadow-xl hidden sm:block">
              <p className="text-white font-bold text-2xl">100+</p>
              <p className="text-white/80 text-sm">Câu chuyện đã số hóa</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Shield, title: 'Bảo tồn', desc: 'Gìn giữ nguyên vẹn cốt truyện và giá trị nhân văn của từng tác phẩm.' },
            { icon: Users, title: 'Cộng đồng', desc: 'Xây dựng không gian giao lưu và chia sẻ cho những người yêu văn học dân gian.' },
            { icon: Heart, title: 'Giáo dục', desc: 'Mang đến những bài học ý nghĩa, góp phần hình thành nhân cách cho trẻ nhỏ.' }
          ].map((item, idx) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5 text-center"
            >
              <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact */}
        <div className="bg-brand-cream rounded-[2.5rem] p-8 md:p-16 border border-brand-primary/10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Liên hệ với chúng tôi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Email</p>
                    <p className="text-gray-900 font-medium">lienhe@cotichviet.vn</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Địa chỉ</p>
                    <p className="text-gray-900 font-medium">Hà Nội, Việt Nam</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold mb-4">Gửi tin nhắn</h4>
                <div className="space-y-3">
                  <input type="text" placeholder="Họ và tên" className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
                  <input type="email" placeholder="Email" className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
                  <textarea placeholder="Tin nhắn của bạn" rows={3} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary/20" />
                  <button className="w-full bg-brand-primary text-white py-2 rounded-lg font-bold hover:bg-brand-primary/90 transition-colors">Gửi ngay</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
