import React from 'react';
import getFullUrl from '../../utils/formatUrl';

const StudentSpotlight = ({ students = [] }) => {
    if (!students || students.length === 0) return null;

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center space-x-2">
                        <span className="w-8 h-[1px] bg-[#cc0000]"></span>
                        <span className="text-[10px] font-black uppercase text-[#cc0000] tracking-[4px]">Shaping Success</span>
                        <span className="w-8 h-[1px] bg-[#cc0000]"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">
                        Student <span className="text-[#003366]">Spotlight</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-sm font-medium">
                        Celebrating the brilliance and achievements of our exceptional students who are setting new benchmarks in excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {students.map((student, idx) => (
                        <div key={idx} className="group relative">
                            {/* Decorative Background Frame */}
                            <div className="absolute inset-0 bg-slate-900 rounded-[32px] translate-x-3 translate-y-3 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500 -z-10"></div>
                            
                            <div className="bg-white rounded-[32px] overflow-hidden border-2 border-slate-100 shadow-xl transition-all duration-500 group-hover:-translate-y-2">
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <img 
                                        src={student.image ? getFullUrl(student.image) : `https://images.unsplash.com/photo-${1500000000000 + (idx*100000)}?q=80&w=1000&auto=format&fit=crop`} 
                                        alt={student.name}
                                        className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                                
                                <div className="p-8 text-center space-y-2">
                                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight group-hover:text-[#cc0000] transition-colors">
                                        {student.name || 'Visionary Student'}
                                    </h4>
                                    <p className="text-[10px] font-bold uppercase text-[#003366] tracking-[2px]">
                                        {student.role || 'Aspiring Professional'}
                                    </p>
                                    
                                    <div className="pt-4 flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                        <button className="text-[10px] font-black uppercase text-[#cc0000] tracking-widest border-b-2 border-[#cc0000] pb-1 hover:text-slate-900 hover:border-slate-900 transition-colors">
                                            View Achievement
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl -z-10 translate-x-1/2"></div>
        </section>
    );
};

export default StudentSpotlight;
