import React from 'react';
import getFullUrl from '../../utils/formatUrl';

const SuccessMarquee = ({ stories = [] }) => {
    if (stories.length === 0) return null;

    // Duplicate stories to ensure enough content for smooth loop
    const displayStories = [...stories, ...stories, ...stories];

    return (
        <section className="py-12 bg-white border-y border-slate-100 overflow-hidden group">
            <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
                <h4 className="text-[10px] font-black uppercase text-[#cc0000] tracking-[5px] mb-2">Our Shining Stars</h4>
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Recent <span className="text-[#003366]">Placements @</span> 2026</h2>
            </div>
            
            <div className="relative flex overflow-x-hidden">
                <div className="animate-marquee whitespace-nowrap flex py-4">
                    {displayStories.map((story, i) => (
                        <div key={i} className="inline-flex items-center mx-8 bg-slate-50 border border-slate-200 p-4 rounded-sm shadow-sm hover:shadow-lg transition-all duration-300 min-w-[300px]">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4 flex-shrink-0">
                                <img 
                                    src={getFullUrl(story.image) || "https://placehold.co/100x100?text=Student"} 
                                    className="w-full h-full object-cover" 
                                    alt={story.name} 
                                />
                            </div>
                            <div className="flex flex-col">
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter">{story.name}</h4>
                                <div className="flex items-center mt-1">
                                    <span className="text-[9px] font-black text-white bg-[#cc0000] px-2 py-0.5 rounded-full mr-2">
                                        {story.package} LPA
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">{story.company}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Second loop for seamless transition */}
                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex py-4">
                    {displayStories.map((story, i) => (
                        <div key={i} className="inline-flex items-center mx-8 bg-slate-50 border border-slate-200 p-4 rounded-sm shadow-sm hover:shadow-lg transition-all duration-300 min-w-[300px]">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4 flex-shrink-0">
                                <img 
                                    src={getFullUrl(story.image) || "https://placehold.co/100x100?text=Student"} 
                                    className="w-full h-full object-cover" 
                                    alt={story.name} 
                                />
                            </div>
                            <div className="flex flex-col">
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter">{story.name}</h4>
                                <div className="flex items-center mt-1">
                                    <span className="text-[9px] font-black text-white bg-[#cc0000] px-2 py-0.5 rounded-full mr-2">
                                        {story.package} LPA
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">{story.company}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
                @keyframes marquee2 {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(0); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                }
                .animate-marquee2 {
                    animation: marquee2 40s linear infinite;
                }
                .group:hover .animate-marquee,
                .group:hover .animate-marquee2 {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
};

export default SuccessMarquee;
