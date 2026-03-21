import React from 'react';
import getFullUrl from '../../utils/formatUrl';
import { Target, TrendingUp, ShieldCheck } from 'lucide-react';

const HomeAbout = ({ data = {} }) => {
    const imageUrl = getFullUrl(data.image);

    return (
        <section className="pb-32 pt-40 bg-white relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-50 to-transparent"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#cc0000]/5 rounded-full blur-[100px] -z-10"></div>
            
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-24 items-center">
                    {/* Left: Interactive Image Composition */}
                    <div className="lg:w-1/2 relative group">
                        <div className="absolute -top-12 -left-12 w-48 h-48 border-[20px] border-slate-50 rounded-full -z-10 animate-pulse"></div>
                        
                        <div className="relative z-10">
                            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-8 border-white group-hover:shadow-[0_60px_120px_-25px_rgba(204,0,0,0.15)] transition-all duration-700">
                                <img 
                                    src={imageUrl || "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                                    alt="Students" 
                                />
                            </div>

                            {/* Floating Placement Badge - More Effective Glassmorphism */}
                            <div className="absolute -bottom-12 -right-10 bg-white/80 backdrop-blur-2xl p-10 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-white/40 hidden md:block animate-bounce-slow">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="p-3 bg-[#cc0000] rounded-2xl shadow-lg shadow-red-900/20">
                                        <Target size={24} className="text-white" />
                                    </div>
                                    <div className="text-5xl font-black text-slate-900 leading-none tracking-tighter">{data.placement || '95%'}</div>
                                </div>
                                <div className="text-[10px] uppercase font-black text-[#cc0000] tracking-[4px] mt-1 pl-1">Placement Excellence</div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Rich Content with Better Hierarchy */}
                    <div className="lg:w-1/2 space-y-12">
                        <div className="space-y-6">
                            <div className="flex items-center space-x-6">
                                <span className="h-[2px] w-12 bg-[#cc0000]"></span>
                                <span className="text-[#cc0000] font-black uppercase tracking-[6px] text-[10px]">Institutional Legacy</span>
                            </div>
                            
                            <h2 className="text-5xl md:text-6xl font-black leading-[1.1] text-slate-900 uppercase tracking-tighter italic">
                                {data.titleMain || 'Pioneering The Future of'} <span className="text-[#003366] block mt-2 not-italic">{data.titleAccent || 'Global Leadership'}</span>.
                            </h2>
                        </div>

                        <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-xl">
                            {data.description || 'Founded with a vision to revolutionize the academic landscape, Arya Sabhyata Group has emerged as a beacon of quality education in India. With multiple campuses and thousands of students, we provide a holistic ecosystem for intellectual growth.'}
                        </p>

                        <div className="grid grid-cols-2 gap-12 pt-6">
                            <div className="space-y-4 group/item">
                                <div className="flex items-center gap-3">
                                    <TrendingUp size={18} className="text-[#cc0000]" />
                                    <div className="text-4xl font-black text-slate-900 group-hover/item:text-[#cc0000] transition-colors">{data.industry || '500+'}</div>
                                </div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[3px]">Corporate Partners</p>
                            </div>
                            <div className="space-y-4 group/item">
                                <div className="flex items-center gap-3">
                                    <ShieldCheck size={18} className="text-[#003366]" />
                                    <div className="text-4xl font-black text-slate-900 group-hover/item:text-[#003366] transition-colors">{data.years || '25'}+</div>
                                </div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[3px]">Years of Excellence</p>
                            </div>
                        </div>

                        <div className="pt-8">
                            <button className="group relative px-12 py-5 bg-slate-900 text-white font-black uppercase text-[11px] tracking-[5px] transition-all hover:bg-[#cc0000] hover:scale-105 active:scale-95 rounded-sm shadow-2xl overflow-hidden">
                                <span className="relative z-10">Discover More</span>
                                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform"></div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 4s ease-in-out infinite;
                }
            `}</style>
        </section>
    );
};

export default HomeAbout;

