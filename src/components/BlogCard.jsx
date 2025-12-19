import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const BlogCard = ({ post }) => {
    return (
        <Link to={`/blog/${post.id}`} className="group block h-full">
            {/* KART ÇERÇEVESİ */}
            <div className="bg-white/90 backdrop-blur-sm font-sans h-full rounded-[1.5rem] overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.1)] transition-all duration-300 ease-out border border-gray-100 flex flex-col">

                {/* Resim Alanı */}
                <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-all z-10" />
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-duration-700 ease-in-out"
                    />
                    {/* Kategori - Daha ince ve zarif */}
                    <span className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[11px] font-medium text-indigo-600 tracking-wide shadow-sm">
                        {post.category}
                    </span>
                </div>

                {/* İçerik Alanı */}
                <div className="p-6 flex flex-col flex-grow">

                    {/* Meta Bilgiler (Tarih) - Gri ve İnce */}
                    <div className="flex items-center gap-3 text-gray-400 text-[11px] mb-3 font-medium tracking-wide uppercase">
                        <span className="flex items-center gap-1"><Calendar size={13} /> {post.date}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="flex items-center gap-1"><Clock size={13} /> {post.readTime}</span>
                    </div>

                    {/* Başlık - Kalınlık azaldı, renk yumuşadı */}
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 leading-snug group-hover:text-indigo-600 transition-colors">
                        {post.title}
                    </h3>

                    {/* Açıklama - İnce, havadar ve okunaklı */}
                    <p className="text-gray-500 text-[15px] leading-relaxed mb-6 line-clamp-3 font-normal">
                        {post.excerpt}
                    </p>

                    {/* Alt Kısım: Yazar */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                        <div className="flex items-center gap-2.5">
                            <img src={post.authorAvatar} alt={post.author} className="w-8 h-8 rounded-full object-cover border border-gray-100" />
                            <p className="text-xs font-medium text-gray-600">{post.author}</p>
                        </div>

                        {/* Buton - Daha sade */}
                        <span className="text-indigo-500 font-medium text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                            Devamını Oku <ArrowRight size={14} />
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BlogCard;