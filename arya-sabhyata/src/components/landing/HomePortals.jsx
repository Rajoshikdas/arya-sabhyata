import React from 'react';
import * as LucideIcons from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const HomePortals = ({ portals = [] }) => {
    // Fallback if no portals and for indexing icons
    const renderIcon = (iconName) => {
        const Icon = LucideIcons[iconName] || LucideIcons.HelpCircle;
        return <Icon size={32} />;
    };

    if (!portals || portals.length === 0) return null;

    return (
        <section className="py-24 bg-[#f8fbff] relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 skew-x-12 translate-x-32 -z-10"></div>
            
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {portals.map((portal, i) => (
                        <a 
                            key={i} 
                            href={portal.url || '#'} 
                            className="group bg-white p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col items-start relative overflow-hidden rounded-sm"
                        >
                            {/* Hover accent background */}
                            <div 
                                className="absolute top-0 right-0 w-24 h-24 translate-x-12 -translate-y-12 opacity-5 group-hover:opacity-10 transition-opacity rounded-full"
                                style={{ backgroundColor: portal.color || '#003366' }}
                            ></div>

                            <div 
                                className="w-16 h-16 flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform rounded-sm"
                                style={{ backgroundColor: portal.color || '#003366' }}
                            >
                                {renderIcon(portal.icon)}
                            </div>

                            <h3 className="text-sm font-black text-[#003366] uppercase tracking-wider mb-4 group-hover:text-[#cc0000] transition-colors leading-tight">
                                {portal.title}
                            </h3>
                            
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed mb-10 line-clamp-2">
                                {portal.desc}
                            </p>

                            <div className="mt-auto flex items-center text-[8px] font-black uppercase tracking-[3px] text-[#cc0000] opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
                                Access Portal <ArrowRight size={12} className="ml-2" />
                            </div>

                            {/* Corner border accent */}
                            <div 
                                className="absolute bottom-0 left-0 w-full h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                                style={{ backgroundColor: portal.color || '#003366' }}
                            ></div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomePortals;
