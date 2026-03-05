import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  History, 
  Users, 
  Utensils, 
  Camera, 
  Calendar, 
  ChevronRight, 
  Menu, 
  X,
  Heart,
  Star,
  Coffee,
  Navigation
} from 'lucide-react';

const SECTIONS = [
  { id: 'intro', label: 'Giới Thiệu' },
  { id: 'people', label: 'Con Người' },
  { id: 'culture', label: 'Văn Hóa' },
  { id: 'explore', label: 'Khám Phá' },
  { id: 'food', label: 'Ẩm Thực' },
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element && element.offsetTop <= scrollPosition && element.offsetTop + element.offsetHeight > scrollPosition) {
          setActiveSection(section.id);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-2xl tracking-tighter text-orange-600">SÀI GÒN</span>
            <span className="font-serif italic text-lg opacity-60">Vi Vu</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-orange-600 ${
                  activeSection === section.id ? 'text-orange-600' : 'text-zinc-500'
                }`}
              >
                {section.label}
              </a>
            ))}
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-display font-bold text-zinc-800"
                >
                  {section.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2070&auto=format&fit=crop" 
            alt="Saigon Skyline" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#fdfbf7]" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-serif italic text-white/80 text-xl md:text-2xl mb-4 block">Chào mừng bạn đến với</span>
            <h1 className="font-display font-black text-7xl md:text-[12vw] leading-[0.85] text-white uppercase tracking-tighter">
              SÀI GÒN
            </h1>
            <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
              <div className="flex items-center gap-2 text-white/90">
                <MapPin size={20} className="text-orange-500" />
                <span className="font-medium tracking-widest uppercase text-sm">Việt Nam</span>
              </div>
              <div className="h-px w-12 bg-white/30 hidden md:block" />
              <div className="flex items-center gap-2 text-white/90">
                <Star size={20} className="text-orange-500" />
                <span className="font-medium tracking-widest uppercase text-sm">Hòn Ngọc Viễn Đông</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-px h-16 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
        </motion.div>
      </header>

      {/* Intro Section */}
      <section id="intro" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <History className="text-orange-600" />
              <span className="text-sm font-bold uppercase tracking-widest text-orange-600">Lịch sử & Vị trí</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-editorial mb-8 leading-tight">
              Thành phố của <br /> <span className="italic">những dòng chảy</span>
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed mb-6">
              Sài Gòn, nay là TP. Hồ Chí Minh, nằm ở trung tâm vùng Đông Nam Bộ, bên dòng sông Sài Gòn thơ mộng. Với vị trí chiến lược, đây là cửa ngõ giao thương quan trọng giữa Việt Nam và quốc tế.
            </p>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Từ một vùng đất hoang sơ cuối thế kỷ XVII, Sài Gòn đã vươn mình trở thành trung tâm kinh tế, tài chính lớn nhất cả nước, nơi giao thoa giữa nét cổ điển Pháp thuộc và sự hiện đại của những tòa nhà chọc trời.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.pexels.com/photos/219692/pexels-photo-219692.jpeg?_gl=1*u0qydu*_ga*MjA5NTI5NjA3Mi4xNzcyNzA1NzE1*_ga_8JE65Q40S6*czE3NzI3MDU3MTQkbzEkZzEkdDE3NzI3MDczNjMkajUyJGwwJGgw" 
              alt="Bưu điện Thành phố" 
              className="rounded-3xl shadow-2xl z-10 relative"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-orange-100 rounded-full -z-0" />
          </motion.div>
        </div>
      </section>

      {/* People Section */}
      <section id="people" className="py-24 bg-zinc-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Users className="mx-auto text-orange-500 mb-4" />
              <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-4">
                SÀI GÒN DỄ THƯƠNG
              </h2>
              <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                Linh hồn của thành phố không nằm ở những tòa nhà, mà ở chính những con người hào sảng, nghĩa tình nơi đây.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Hào Sảng",
                desc: "Sẵn lòng giúp đỡ người lạ bằng một nụ cười chân tình, những bình trà đá miễn phí bên vỉa hè.",
                img: "https://images.pexels.com/photos/32530095/pexels-photo-32530095.jpeg"
              },
              {
                title: "Năng Động",
                desc: "Thành phố không ngủ, nơi những ước mơ luôn rực cháy từ sáng sớm tinh mơ đến đêm muộn.",
                img: "https://images.pexels.com/photos/2427798/pexels-photo-2427798.jpeg"
              },
              {
                title: "Đa Dạng",
                desc: "Nơi hội tụ của mọi miền đất nước, mỗi người mang một bản sắc nhưng cùng chung nhịp đập Sài Thành.",
                img: "https://images.pexels.com/photos/1183139/pexels-photo-1183139.jpeg?_gl=1*1vufvxv*_ga*MjA5NTI5NjA3Mi4xNzcyNzA1NzE1*_ga_8JE65Q40S6*czE3NzI3MDU3MTQkbzEkZzEkdDE3NzI3MDYwMDMkajUyJGwwJGgw"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-3xl font-display font-bold uppercase italic">{item.title}</h3>
                  </div>
                </div>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section id="culture" className="py-24 px-6 bg-[#f5f2ed]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2 order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_Pjd9wVrbyrGN6HTds5a6z04S0Sao99xsOQ&s" 
                  alt="Tết Sài Gòn" 
                  className="rounded-2xl aspect-square object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://nads.1cdn.vn/2024/03/08/2.jpg" 
                  alt="Lễ hội" 
                  className="rounded-2xl aspect-square object-cover shadow-lg mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:w-1/2 order-1 md:order-2">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="text-orange-600" />
                <span className="text-sm font-bold uppercase tracking-widest text-orange-600">Văn hóa & Lễ hội</span>
              </div>
              <h2 className="text-5xl font-editorial mb-8">Nơi <span className="italic">truyền thống</span> <br /> gặp gỡ hiện đại</h2>
              <div className="space-y-8">
                <div>
                  <h4 className="font-display font-bold text-xl mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full" />
                    Tết Nguyên Đán
                  </h4>
                  <p className="text-zinc-600">Khoảnh khắc thiêng liêng nhất trong năm, khi Sài Gòn rực rỡ sắc hoa mai vàng và nhộn nhịp những chuyến xe trở về gia đình.</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-600 rounded-full" />
                    Tết Trung Thu
                  </h4>
                  <p className="text-zinc-600">Phố lồng đèn Lương Nhữ Học lung linh sắc màu, tiếng trống lân rộn rã khắp các con hẻm nhỏ.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section id="explore" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Camera className="mx-auto text-orange-600 mb-4" />
          <h2 className="text-5xl font-editorial italic">Điểm đến không thể bỏ qua</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Dinh Độc Lập",
              desc: "Biểu tượng lịch sử của thắng lợi hòa bình, mang phong cách kiến trúc Á Đông hiện đại.",
              img: "https://ik.imagekit.io/tvlk/blog/2025/04/dinh-doc-lap.jpg?tr=q-70,c-at_max,w-1000,h-600"
            },
            {
              name: "Chợ Bến Thành",
              desc: "Ngôi chợ biểu tượng với tháp đồng hồ bốn mặt, nơi bạn tìm thấy mọi tinh hoa Sài Thành.",
              img: "https://static.vinwonders.com/production/cho-ben-thanh-1.jpg"
            },
            {
              name: "Phố Bùi Viện",
              desc: "Thành phố không ngủ, nơi náo nhiệt suốt đêm với âm nhạc và văn hóa đường phố đa dạng.",
              img: "https://static.vinwonders.com/production/pho-tay-bui-vien-10.jpg"
            }
          ].map((place, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-zinc-100"
            >
              <img 
                src={place.img} 
                alt={place.name} 
                className="w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-8">
                <h3 className="text-2xl font-display font-bold mb-3">{place.name}</h3>
                <p className="text-zinc-500 mb-6">{place.desc}</p>
                <button className="flex items-center gap-2 text-orange-600 font-bold text-sm uppercase tracking-widest group">
                  Tìm hiểu thêm <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Food Section */}
      <section id="food" className="py-24 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Utensils className="mb-6 text-orange-200" />
              <h2 className="text-6xl font-display font-black uppercase italic leading-none mb-8">
                ĂN NGON <br /> SÀI THÀNH
              </h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="text-4xl font-editorial italic text-orange-200">01</div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2">Bánh Mì Sài Gòn</h4>
                    <p className="text-orange-100 opacity-80">"Vua đường phố" với lớp vỏ giòn tan, ruột xốp nhẹ và vũ trụ hương vị bên trong.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="text-4xl font-editorial italic text-orange-200">02</div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2">Cơm Tấm</h4>
                    <p className="text-orange-100 opacity-80">Món ăn mộc mạc nhưng đầy sức sống, hơi thở của thành phố phóng khoáng.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="text-4xl font-editorial italic text-orange-200">03</div>
                  <div>
                    <h4 className="text-2xl font-bold mb-2">Phở Việt Nam</h4>
                    <p className="text-orange-100 opacity-80">Linh hồn trong bát nước dùng trong vắt, niềm tự hào của ẩm thực Việt.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full scale-110"
              />
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
                alt="Saigon Food" 
                className="rounded-full aspect-square object-cover shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center bg-[#fdfbf7]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl md:text-8xl font-display font-black uppercase tracking-tighter mb-8 text-stroke text-zinc-900">
            SÀI GÒN ĐANG ĐỢI BẠN
          </h2>
          <p className="text-xl text-zinc-500 mb-12 font-serif italic">
            "Sợ bạn không đi, chứ sợ gì không nơi đến"
          </p>
          <button className="bg-zinc-900 text-white px-12 py-6 rounded-full font-bold uppercase tracking-widest hover:bg-orange-600 transition-colors flex items-center gap-3 mx-auto">
            Bắt đầu hành trình <Navigation size={20} />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-100 py-20 px-6 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display font-extrabold text-2xl tracking-tighter text-orange-600">SÀI GÒN</span>
              <span className="font-serif italic text-lg opacity-60">Vi Vu</span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-8">
              Tạp chí dùng cho mục đích cá nhân học tập và quảng bá vẻ đẹp của thành phố Hồ Chí Minh.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-zinc-200 cursor-pointer hover:bg-orange-50 transition-colors">
                <Coffee size={18} className="text-zinc-600" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-zinc-200 cursor-pointer hover:bg-orange-50 transition-colors">
                <Heart size={18} className="text-zinc-600" />
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Liên hệ</h5>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li>Địa chỉ: 451 Tô Hiến Thành, P14, Q10, TP.HCM</li>
              <li>Email: nxbnltk@gmail.com</li>
              <li>Tác giả: Nguyễn Lâm Thế Khang</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Khám phá</h5>
            <ul className="space-y-4 text-zinc-500 text-sm">
              {SECTIONS.map(s => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-orange-600 transition-colors">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-400 text-xs uppercase tracking-widest">© 2026 Vi Vu Sài Gòn. All rights reserved.</p>
          <div className="flex gap-8 text-zinc-400 text-xs uppercase tracking-widest">
            <span className="cursor-pointer hover:text-zinc-900">Privacy Policy</span>
            <span className="cursor-pointer hover:text-zinc-900">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

