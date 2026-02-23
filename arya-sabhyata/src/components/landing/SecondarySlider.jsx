import React, { useState, useEffect } from 'react';
import getFullUrl from '../../utils/formatUrl';

const SecondarySlider = ({ images = [], title = "" }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const defaultImages = [
        "https://images.unsplash.com/photo-1541339907198-e08756ebafe1?q=80&w=2000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1523050853064-dbad350e02ee?q=80&w=2000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=2000&auto=format&fit=crop"
    ];

    const displayImages = images.length > 0 ? images : defaultImages;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % displayImages.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [displayImages.length]);

    return (
        <header className="relative h-[450px] bg-slate-900 flex items-center overflow-hidden">
            {displayImages.map((img, idx) => (
                <div 
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#003366] via-[#003366]/60 to-transparent z-10"></div>
                    <img 
                        src={getFullUrl(img)} 
                        className={`absolute inset-0 w-full h-full object-cover transform transition-transform duration-[6000ms] ${idx === currentIndex ? 'scale-110' : 'scale-100'}`}
                        alt="Background"
                    />
                </div>
            ))}
            
            <div className="max-w-7xl mx-auto px-4 relative z-20 w-full">
                <div className="max-w-3xl">
                    <div className="h-1 w-20 bg-amber-400 mb-6"></div>
                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-4">
                        {title}
                    </h1>
                    <div className="flex items-center space-x-2 text-white/70 text-[10px] uppercase font-bold tracking-[3px]">
                        <span>About</span>
                        <div className="w-1.5 h-1.5 bg-[#cc0000] rounded-full"></div>
                        <span className="text-amber-400">Governance</span>
                        <div className="w-1.5 h-1.5 bg-[#cc0000] rounded-full"></div>
                        <span>Excellence</span>
                    </div>
                </div>
            </div>

            {/* Slide dots */}
            <div className="absolute bottom-10 right-10 flex space-x-2 z-30">
                {displayImages.map((_, idx) => (
                    <div 
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-8 bg-amber-400' : 'w-2 bg-white/30'}`}
                    ></div>
                ))}
            </div>
        </header>
    );
};

export default SecondarySlider;
