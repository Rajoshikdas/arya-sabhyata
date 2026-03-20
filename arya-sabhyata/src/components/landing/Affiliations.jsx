import React from 'react';
import getFullUrl from '../../utils/formatUrl';

const AffiliationsBase = ({ logos = [] }) => {
    if (logos.length === 0) return null;

    // Duplicate logos to create a seamless infinite scroll effect
    const extendedLogos = [...logos, ...logos, ...logos, ...logos];

    return (
        <section className="py-20 bg-white border-y border-slate-100 overflow-hidden relative">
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
            
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-4xl font-black text-[#003366] uppercase tracking-tighter italic">
                            Affiliation & <span className="text-[#cc0000]">Accreditation</span>
                        </h2>
                        <div className="h-1 w-20 bg-[#cc0000] mt-2"></div>
                    </div>
                    <p className="max-w-md text-slate-500 font-bold text-xs uppercase tracking-widest leading-loose text-center md:text-left">
                        Our excellence is validated by major industrial and academic regulatory bodies across India.
                    </p>
                </div>
            </div>

            {/* Auto Scrolling Marquee Container */}
            <div className="w-full relative">
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 hidden md:block" />
                <div className="marquee-container gap-16 px-8">
                    {extendedLogos.map((logo, idx) => (
                        <div key={idx} className="h-20 w-48 flex items-center justify-center transition-all duration-500 group flex-shrink-0 cursor-pointer">
                            <img 
                                src={getFullUrl(logo)} 
                                alt="Accreditation" 
                                className="max-h-full max-w-full object-contain transform group-hover:scale-110 transition-transform" 
                            />
                        </div>
                    ))}
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 hidden md:block" />
            </div>
        </section>
    );
};

export default AffiliationsBase;
