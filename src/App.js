import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BlogCard from './components/BlogCard';
import BlogPostDetail from './components/BlogPostDetail'; // Detay sayfasını import et
import { usePosts } from './hooks/usePosts';
import { Sparkles } from 'lucide-react';

// Anasayfa Bileşeni (Eski App.js içeriğinin makyajlanmış hali)
// ... Diğer importlar aynı kalsın (Sparkles, BlogCard vb.)

const HomePage = () => {
  const { posts } = usePosts();

  return (
    <div className="min-h-screen relative font-sans text-gray-800">

      {/* --- GÖKYÜZÜ ARKA PLANI (YENİ) --- */}
      {/* fixed ile sabitledik, z-0 ile en arkaya attık */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-100"></div>

      {/* Dekoratif "Bulut" Işıklandırmaları (Opsiyonel ama çok havalı durur) */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white/40 rounded-full mix-blend-overlay blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30rem] h-[30rem] bg-indigo-300/30 rounded-full mix-blend-multiply blur-3xl opacity-60"></div>
      </div>

      {/* İçerik Wrapper (z-10 ile arka planın üzerine çıkarıyoruz) */}
      <div className="relative z-10">

        {/* Navbar: Artık tam beyaz değil, hafif şeffaf (Glassy) */}
        <nav className="bg-white/40 backdrop-blur-md border-b border-white/20 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 text-3xl font-black text-indigo-900 tracking-tighter">
              <Sparkles className="text-indigo-600" size={28} />
              DailyFlow<span className="text-indigo-600">.</span>
            </Link>
            <div className="hidden md:flex space-x-8 text-gray-700 font-bold text-sm uppercase tracking-widest">
              <Link to="/" className="hover:text-indigo-600 transition-colors">Anasayfa</Link>
              <a href="#" className="hover:text-indigo-600 transition-colors">Popüler</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Yazarlar</a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="py-24 px-6 text-center">
          <h2 className="text-6xl md:text-7xl font-black text-indigo-950 mb-6 leading-tight drop-shadow-sm">
            Gökyüzü Kadar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-600">Sınırsız Fikirler</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed font-medium">
            İlham verici hikayeler, teknoloji ve yaşam üzerine küratörlü içerikler.
          </p>
        </header>

        {/* Blog Grid */}
        <main className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white/30 backdrop-blur-sm py-8 text-center text-indigo-900/60 border-t border-white/20 text-sm font-semibold">
          © 2024 DailyFlow. Tüm hakları saklıdır.
        </footer>
      </div>
    </div>
  );
};
// ... App fonksiyonu aynı kalsın


// Ana App Bileşeni - Router Ayarları
function App() {
  return (
    <Router>
      <Routes>
        {/* "/" adresine gidince HomePage açılsın */}
        <Route path="/" element={<HomePage />} />

        {/* "/blog/1" gibi adreslere gidince detay sayfası açılsın */}
        <Route path="/blog/:id" element={<BlogPostDetail />} />
      </Routes>
    </Router>
  );
}

export default App;