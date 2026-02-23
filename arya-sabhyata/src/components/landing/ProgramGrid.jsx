import React from 'react';
import { School, GraduationCap, Users, Globe, ArrowRight } from 'lucide-react';

const ProgramGrid = ({ onInquiry }) => {
    return (
        <section className="relative -mt-16 z-20 max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 shadow-3xl">
                {[
                    { title: 'Engineering', icon: School, color: 'bg-[#cc0000]' },
                    { title: 'Management', icon: Users, color: 'bg-[#003366]' },
                    { title: 'Medical Sciences', icon: GraduationCap, color: 'bg-amber-500' },
                    { title: 'Global Education', icon: Globe, color: 'bg-slate-900' }
                ].map((box, i) => (
                    <div 
                        key={i} 
                        onClick={onInquiry}
                        className={`${box.color} p-10 text-white group cursor-pointer hover:-translate-y-2 transition-all duration-500 relative overflow-hidden`}
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <box.icon size={120} />
                        </div>
                        <box.icon size={40} className="mb-6" />
                        <h3 className="text-xl font-black uppercase tracking-widest mb-4">{box.title}</h3>
                        <p className="text-xs text-white/70 font-bold uppercase tracking-widest mb-6">Explore Excellence</p>
                        <button className="flex items-center text-[10px] font-black tracking-[3px] uppercase">
                            View Details <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProgramGrid;
