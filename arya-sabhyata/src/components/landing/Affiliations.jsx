import React from 'react';

const AffiliationsBase = ({ logos = [] }) => {
    if (logos.length === 0) return null;

    return (
        <section className="py-20 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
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

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
                    {logos.map((logo, idx) => (
                        <div key={idx} className="h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 group">
                            <img 
                                src={logo.startsWith('http') ? logo : `https://landing-page-02pm.onrender.com${logo}`} 
                                alt="Accreditation" 
                                className="max-h-full max-w-full object-contain transform group-hover:scale-110 transition-transform" 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AffiliationsBase;
