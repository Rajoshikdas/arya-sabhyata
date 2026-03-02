import React from 'react';
import { BookOpen, Globe, ArrowRight, Briefcase, GraduationCap, Cpu, FlaskConical, Palette, Stethoscope, Scale, Building2 } from 'lucide-react';

// Map of icon names to components for dynamic rendering
const iconMap = {
    BookOpen, Globe, Briefcase, GraduationCap, Cpu, FlaskConical, Palette, Stethoscope, Scale, Building2
};

const defaultCourses = [
    { title: 'Technical Education', desc: 'B.Tech programs in 12+ specializations with research focus.', icon: 'BookOpen' },
    { title: 'Management & Business', desc: 'MBA and BBA programs with niche specializations.', icon: 'Briefcase' },
    { title: 'Computer Applications', desc: 'Mastering the world of software with MCA and BCA.', icon: 'Globe' },
];

const CourseSections = ({ data = {}, courses = [], onInquiry }) => {
    const displayCourses = courses.length > 0 ? courses : defaultCourses;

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

                <div className={`grid grid-cols-1 ${displayCourses.length === 2 ? 'md:grid-cols-2' : displayCourses.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
                    {displayCourses.map((c, i) => {
                        const IconComponent = iconMap[c.icon] || BookOpen;
                        return (
                            <div 
                                key={i} 
                                onClick={onInquiry}
                                className="bg-white/5 p-12 border border-white/10 hover:bg-white hover:text-slate-900 transition-all duration-500 group cursor-pointer"
                            >
                                <IconComponent size={48} className="text-[#cc0000] mb-8 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-black uppercase mb-4">{c.title}</h4>
                                <p className="text-sm text-slate-400 group-hover:text-slate-600 leading-relaxed mb-8">{c.desc}</p>
                                <button className="flex items-center text-[#cc0000] font-black text-[10px] tracking-widest uppercase">
                                    ENROLL NOW <ArrowRight size={14} className="ml-2" />
                                </button>
                            </div>
                        );
                    })}
                </div>
             </div>
        </section>
    );
};

export default CourseSections;
