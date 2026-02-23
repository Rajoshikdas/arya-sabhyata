import React from 'react';
import getFullUrl from '../../utils/formatUrl';

const HomeAbout = ({ data = {} }) => {
    const imageUrl = getFullUrl(data.image);

    return (
        <section className="pb-24 pt-32 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-20 items-center">
                    <div className="lg:w-1/2 relative">
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-100 rounded-full -z-10"></div>
                        <img 
                            src={imageUrl || "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop"} 
                            className="rounded-2xl shadow-3xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover" 
                            alt="Students" 
                        />
                        <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-2xl shadow-2xl border-t-8 border-[#cc0000] hidden md:block">
                            <div className="text-4xl font-black text-slate-900 leading-none">{data.placement || '95%'}</div>
                            <div className="text-[10px] uppercase font-black text-[#cc0000] tracking-widest mt-2">Placement Record</div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 space-y-8">
                        <div className="flex items-center space-x-4">
                            <img src="/logo-square.png" alt="Icon" className="h-12 w-auto" 
                                onError={(e) => { e.target.style.display = "none"; }}
                            />
                            <div>
                                <h3 className="text-[#cc0000] font-black uppercase tracking-[5px] text-[11px] mb-2">Legacy in Education</h3>
                                <h2 className="text-4xl md:text-5xl font-black leading-tight text-slate-900 uppercase tracking-tighter">
                                    {data.titleMain || 'Pioneering The Future of'} <span className="text-[#003366]">{data.titleAccent || 'Excellence'}</span>.
                                </h2>
                            </div>
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium">
                            {data.description || 'Founded with a vision to revolutionize the academic landscape, Arya Sabhyata Group has emerged as a beacon of quality education in India. With multiple campuses and thousands of students, we provide a holistic ecosystem for intellectual growth.'}
                        </p>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <div className="text-3xl font-black text-[#cc0000]">{data.industry || '500+'}</div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Industry Ties</p>
                            </div>
                            <div className="space-y-2 flex flex-col">
                                <div className="text-3xl font-black text-[#003366]">{data.years || '25'}+</div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Years of Trust</p>
                            </div>
                        </div>
                        <button className="px-10 py-4 bg-slate-900 text-white font-black uppercase text-[11px] tracking-widest hover:bg-[#cc0000] transition-colors rounded-sm">
                            Read More About Us
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeAbout;
