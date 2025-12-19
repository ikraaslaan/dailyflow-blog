import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PostService } from '../services/PostService';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';

const BlogPostDetail = () => {
    const { id } = useParams(); // URL'den ID'yi al (örn: /blog/1 -> id=1)
    const [post, setPost] = useState(null);

    useEffect(() => {
        // ID string olarak gelir, sayıya çevirip servisten çekelim
        const fetchedPost = PostService.getPostById(parseInt(id));
        setPost(fetchedPost);
        window.scrollTo(0, 0); // Sayfa açılınca en üste kaydır
    }, [id]);

    if (!post) {
        return <div className="min-h-screen flex items-center justify-center">Yükleniyor veya yazı bulunamadı...</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 pb-20">
            {/* Geri Dön Butonu ve Görsel Header */}
            <div className="relative h-[60vh] bg-gray-900">
                <div className="absolute inset-0 opacity-60 bg-gradient-to-b from-black/10 to-black/90"></div>
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />

                <div className="absolute top-0 left-0 w-full p-6 z-20">
                    <Link to="/" className="inline-flex items-center gap-2 text-white bg-white/20 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/30 transition-all font-medium">
                        <ArrowLeft size={18} /> Anasayfaya Dön
                    </Link>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 max-w-4xl mx-auto">
                    <span className="inline-block bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
                        {post.category}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
                        {post.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-6 text-white/90 font-medium">
                        <div className="flex items-center gap-2">
                            <img src={post.authorAvatar} alt={post.author} className="w-10 h-10 rounded-full border-2 border-primary-500" />
                            <span>{post.author}</span>
                        </div>
                        <span className="flex items-center gap-2"><Calendar size={18} /> {post.date}</span>
                        <span className="flex items-center gap-2"><Clock size={18} /> {post.readTime}</span>
                    </div>
                </div>
            </div>

            {/* İçerik Alanı */}
            <article className="max-w-3xl mx-auto px-6 py-16">
                <p className="text-2xl text-gray-600 leading-relaxed font-medium mb-12 border-l-4 border-primary-500 pl-6 italic">
                    {post.excerpt}
                </p>

                {/* HTML içeriğini güvenli bir şekilde basmak için */}
                <div
                    className="prose prose-lg prose-indigo max-w-none marker:text-primary-600"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </article>
        </div>
    );
};

export default BlogPostDetail;