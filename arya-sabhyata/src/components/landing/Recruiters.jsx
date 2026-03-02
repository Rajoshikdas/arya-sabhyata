import React from 'react';
import getFullUrl from '../../utils/formatUrl';

const Recruiters = ({ logos = [] }) => {
    if (logos.length === 0) return null;

    return (
        <section className="py-24 bg-slate-900 overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#cc0000]/5 -skew-x-12 translate-x-20"></div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <p className="text-[#cc0000] font-black uppercase text-[10px] tracking-[6px] mb-4">Industrial Network</p>
                    <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic">
                        Our Prominent <span className="text-white/40">Recruiters</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-10 gap-y-16 items-center">
                    {logos.map((logo, idx) => (
                        <div key={idx} className="h-16 flex items-center justify-center group">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 w-full h-full flex items-center justify-center hover:bg-white/20 transition-all duration-500 border border-white/5 hover:border-white/15">
                                <img 
                                    src={getFullUrl(logo)} 
                                    alt="Recruiter Logo" 
                                    className="max-h-full max-w-full object-contain transform group-hover:scale-110 transition-transform" 
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest max-w-2xl mx-auto leading-loose">
                        Over 500+ global brands trust Arya Sabhyata graduates for their innovation, 
                        technical prowess, and professional leadership capabilities.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Recruiters;
