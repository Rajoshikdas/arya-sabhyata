import React, { useState, useEffect } from 'react';
import Header from '../components/landing/Header';
import TopBar from '../components/landing/TopBar';
import Footer from '../components/landing/Footer';
import EnquiryModal from '../components/landing/EnquiryModal';
import { useLocation } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import api from '../utils/axios';
import getFullUrl from '../utils/formatUrl';

const Blog = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
    const [content, setContent] = useState({});
    const [blogPosts, setBlogPosts] = useState([]);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        
        fetchContent();
        window.scrollTo(0, 0);

        return () => window.removeEventListener('scroll', handleScroll);
    }, [location]);

    const fetchContent = async () => {
        try {
            const res = await api.get('/content');
            const contentMap = {};
            res.data.data.forEach(item => {
                contentMap[item.key] = item.value;
            });
            setContent(contentMap);
            
            if (contentMap.blog_posts) {
                try {
                    setBlogPosts(JSON.parse(contentMap.blog_posts));
                } catch (e) {
                    console.error("Failed to parse blog posts", e);
                }
            }
        } catch (err) {
            console.error("Failed to load web content", err);
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            {!isScrolled && <TopBar data={content} />}
            <Header 
                isScrolled={isScrolled} 
                onApply={() => setIsInquiryOpen(true)}
                logo={content.site_logo}
                email={content.contact_email}
                phone={content.contact_phone}
                applyUrl={content.apply_url}
                colleges={content.colleges_list}
            />

            {/* Internal Hero */}
            <header className="relative h-[350px] bg-slate-900 flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-[#003366]/90 z-10 border-b-8 border-[#cc0000]"></div>
                <img 
                    src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000&auto=format&fit=crop" 
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Blog Hero"
                />
                <div className="max-w-7xl mx-auto px-4 relative z-20 w-full text-center">
                    <h3 className="text-[#cc0000] font-black uppercase tracking-[8px] text-[12px] mb-4">The Campus Journal</h3>
                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
                        Campus <span className="text-[#cc0000]">Stories</span>
                    </h1>
                </div>
            </header>

            {/* Blog Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    {blogPosts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                            {blogPosts.map((post, idx) => (
                                <article key={idx} className="group cursor-pointer flex flex-col h-full">
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-sm mb-8 shadow-2xl group-hover:shadow-3xl transition-all duration-700">
                                        <img 
                                            src={post.image?.startsWith('http') ? post.image : getFullUrl(post.image)} 
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                                            alt={post.title} 
                                        />
                                        <div className="absolute top-6 left-6 bg-[#cc0000] text-white text-[9px] font-black uppercase py-1.5 px-4 tracking-widest shadow-xl">
                                            {post.category || 'FEATURED'}
                                        </div>
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500">
                                                <ArrowRight size={24} className="text-[#cc0000]" />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-4 flex-1">
                                        <div className="flex items-center space-x-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                            <span className="flex items-center">
                                                <Calendar size={14} className="mr-2 text-[#cc0000]" />
                                                {post.date}
                                            </span>
                                            <span className="flex items-center">
                                                <User size={14} className="mr-2 text-[#cc0000]" />
                                                {post.author}
                                            </span>
                                        </div>
                                        
                                        <h3 className="text-2xl font-black uppercase tracking-tighter text-slate-900 group-hover:text-[#cc0000] transition-colors leading-tight">
                                            {post.title}
                                        </h3>
                                        
                                        <p className="text-slate-500 font-medium leading-relaxed italic border-l-4 border-slate-100 pl-6 py-2 group-hover:border-[#cc0000] transition-colors">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-32 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                            <h2 className="text-2xl font-black uppercase text-slate-400 tracking-widest">Stories coming soon...</h2>
                        </div>
                    )}
                </div>
            </section>

            <Footer data={content} />
            <EnquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
        </div>
    );
};

export default Blog;
