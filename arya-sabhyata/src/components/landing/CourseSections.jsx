import React from 'react';
import { BookOpen, Globe, ArrowRight } from 'lucide-react';

// Simple icon placeholders
const Briefcase = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
);

const CourseSections = ({ data = {}, onInquiry }) => {
    return (
        <section className="py-24 bg-slate-900 text-white relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#cc0000]/5 -skew-x-12"></div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-xl">
                        <h3 className="text-[#cc0000] font-black uppercase tracking-[5px] text-[11px] mb-4">{data.title || 'Academic Programs'}</h3>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Choose Your <span className="text-[#cc0000]">{data.highlight || 'Future'}</span> Path.</h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3">
                    {[
                        { title: 'Technical Education', desc: 'B.Tech programs in 12+ specializations with research focus.', icon: BookOpen },
                        { title: 'Management & Business', desc: 'MBA and BBA programs with niche specializations.', icon: Briefcase },
                        { title: 'Computer Applications', desc: 'Mastering the world of software with MCA and BCA.', icon: Globe },
                    ].map((c, i) => (
                        <div 
                            key={i} 
                            onClick={onInquiry}
                            className="bg-white/5 p-12 border border-white/10 hover:bg-white hover:text-slate-900 transition-all duration-500 group cursor-pointer"
                        >
                            <c.icon size={48} className="text-[#cc0000] mb-8 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-black uppercase mb-4">{c.title}</h4>
                            <p className="text-sm text-slate-400 group-hover:text-slate-600 leading-relaxed mb-8">{c.desc}</p>
                            <button className="flex items-center text-[#cc0000] font-black text-[10px] tracking-widest uppercase">
                                ENROLL NOW <ArrowRight size={14} className="ml-2" />
                            </button>
                        </div>
                    ))}
                </div>
             </div>
        </section>
    );
};

export default CourseSections;
