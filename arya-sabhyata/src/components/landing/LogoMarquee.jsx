import React from 'react';
import getFullUrl from '../../utils/formatUrl';

const LogoMarquee = ({ logos = [], title = "Affiliation &", highlight = "Accreditation", description = "Our excellence is validated by major industrial and academic regulatory bodies across India." }) => {
    if (logos.length === 0) return null;

    // Duplicate logos to create a seamless infinite scroll effect
    const extendedLogos = [...logos, ...logos, ...logos, ...logos];

    return (
        <section className="py-24 bg-white border-y border-slate-50 overflow-hidden relative">
            <style>{`
                @keyframes marqueeScroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .marquee-container {
                    display: flex;
                    width: max-content;
                    animation: marqueeScroll 40s linear infinite;
                }
                .marquee-container:hover {
                    animation-play-state: paused;
                }
            `}</style>
            
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex flex-col md:flex-row items-end justify-between gap-10">
                    <div className="space-y-4">
                        <div className="h-1 w-12 bg-[#cc0000]"></div>
                        <h2 className="text-4xl md:text-5xl font-black text-[#003366] uppercase tracking-tighter leading-none">
                            {title} <span className="text-[#cc0000]">{highlight}</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-slate-500 font-medium text-sm leading-relaxed text-left">
                        {description}
                    </p>
                </div>
            </div>

            {/* Auto Scrolling Marquee Container */}
            <div className="w-full relative py-4">
                <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-10 hidden md:block" />
                <div className="marquee-container gap-20 px-10">
                    {extendedLogos.map((logo, idx) => (
                        <div key={idx} className="h-16 w-40 flex items-center justify-center transition-all duration-700 group flex-shrink-0 cursor-default">
                            <img 
                                src={getFullUrl(logo)} 
                                alt="Partner Logo" 
                                className="max-h-full max-w-full object-contain transform hover:scale-110 transition-all duration-500" 
                            />
                        </div>
                    ))}
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-10 hidden md:block" />
            </div>
        </section>
    );
};

export default LogoMarquee;
