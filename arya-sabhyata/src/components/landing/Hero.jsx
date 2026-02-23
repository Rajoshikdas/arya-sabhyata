import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import getFullUrl from '../../utils/formatUrl';

const Hero = ({ data = {} }) => {
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    const navigate = useNavigate();
    const isVideo = data.bgType === 'video' && (data.video);
    const videoUrl = getFullUrl(data.video);
    const imageUrl = getFullUrl(data.image);

    const handleExploreClick = () => {
        navigate('/about');
    };

    const handleWatchClick = () => {
        setIsVideoModalOpen(true);
    };

    return (
        <>
            <section className="relative h-[650px] bg-slate-200 overflow-hidden">
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/90 to-transparent z-10"></div>
                
                {/* Background Content */}
                {isVideo ? (
                    <video 
                        autoPlay 
                        muted 
                        loop 
                        playsInline
                        crossOrigin="anonymous"
                        className="absolute inset-0 w-full h-full object-cover"
                        key={videoUrl}
                    >
                        <source src={videoUrl} />
                        Your browser does not support the video tag.
                    </video>
                ) : (
                    <img 
                        src={imageUrl || "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2000&auto=format&fit=crop"}
                        className="absolute inset-0 w-full h-full object-cover animate-slowZoom"
                        alt="Hero Banner"
                    />
                )}

                {/* Content Container */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
                    <div className="max-w-2xl space-y-6">
                        {data.badge && (
                            <span className="bg-amber-400 text-[#003366] px-4 py-1 text-xs font-black uppercase tracking-[4px] inline-block">
                                {data.badge}
                            </span>
                        )}
                        
                        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] uppercase tracking-tighter">
                            {data.title || 'Building Pillars of Life.'}
                        </h1>

                        <p className="text-xl text-slate-100 font-medium max-w-lg leading-relaxed border-l-4 border-[#cc0000] pl-6 uppercase tracking-wider text-[14px]">
                            {data.description || 'Arya Sabhyata Group of Institutions - Delivering Academic Excellence, Innovation and Global Placements since 25 years.'}
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            {data.btn1Text && (
                                <button 
                                    onClick={handleExploreClick}
                                    className="bg-[#cc0000] hover:bg-white hover:text-[#cc0000] text-white px-10 py-5 rounded-sm font-black uppercase text-[12px] tracking-widest transition-all shadow-2xl cursor-pointer"
                                >
                                    {data.btn1Text}
                                </button>
                            )}
                            
                            {data.btn2Text && (
                                <button 
                                    onClick={handleWatchClick}
                                    className="bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#003366] text-white px-8 py-5 rounded-sm font-black uppercase text-[12px] tracking-widest transition-all flex items-center cursor-pointer"
                                >
                                    <Play size={18} className="mr-3 fill-current" /> {data.btn2Text}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Fullscreen Video Modal */}
            {isVideoModalOpen && (
                <div 
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm"
                    onClick={() => setIsVideoModalOpen(false)}
                >
                    {/* Close Button */}
                    <button 
                        onClick={() => setIsVideoModalOpen(false)}
                        className="absolute top-6 right-6 z-[10000] bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all backdrop-blur-md"
                    >
                        <X size={28} />
                    </button>

                    {/* Video Container */}
                    <div 
                        className="relative w-[90vw] max-w-5xl aspect-video rounded-lg overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {videoUrl ? (
                            <video 
                                autoPlay 
                                controls 
                                playsInline
                                crossOrigin="anonymous"
                                className="w-full h-full object-contain bg-black"
                            >
                                <source src={videoUrl} />
                                Your browser does not support the video tag.
                            </video>
                        ) : (
                            <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-white">
                                <Play size={64} className="text-white/30 mb-4" />
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No video available</p>
                                <p className="text-slate-600 text-xs mt-2">Upload a video from the admin panel</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default Hero;
