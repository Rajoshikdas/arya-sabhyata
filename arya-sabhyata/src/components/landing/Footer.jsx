import React from 'react';
import { Facebook, Twitter, Instagram, MapPin, Phone } from 'lucide-react';
import getFullUrl from '../../utils/formatUrl';

const Footer = ({ data = {} }) => {
    // Parse student_spotlight whether it's a JSON string or already an array
    const studentSpotlight = (() => {
        if (Array.isArray(data.student_spotlight)) return data.student_spotlight;
        if (data.home_student_spotlight) {
            try { return JSON.parse(data.home_student_spotlight); } catch (e) { return []; }
        }
        if (typeof data.student_spotlight === 'string') {
            try { return JSON.parse(data.student_spotlight); } catch (e) { return []; }
        }
        return [];
    })();

    return (
        <footer className="bg-slate-900 border-t-8 border-[#cc0000] pt-24 pb-12 text-white">
            <div className="px-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
                    <div className="space-y-12">
                        <div className="flex flex-col">
                            <img 
                                src="/logoback.png" 
                                alt="Arya Sabhyata Logo" 
                                className="h-20 w-auto object-contain mb-8 self-start" 
                                onError={(e) => { e.target.style.display = 'none'; }}
                            />
                            {/* <h2 className="text-5xl font-serif italic font-black text-[#cc0000] leading-none tracking-tight">
                                Arya Sabhyata
                            </h2>
                            <div className="mt-6">
                                <span className="text-[11px] font-black uppercase tracking-[0.6rem] text-white/90 block">
                                    Group of Institutions
                                </span>
                            </div> */}
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed font-medium max-w-sm">
                            {data.footer_desc || 'Arya Sabhyata Group is a leading provider of multi-disciplinary education, providing a pathway to global employability and thought leadership.'}
                        </p>
                        <div className="flex space-x-3">
                            {data.footer_facebook && (
                                <a href={data.footer_facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-all"><Facebook size={16} /></a>
                            )}
                            {data.footer_twitter && (
                                <a href={data.footer_twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-all"><Twitter size={16} /></a>
                            )}
                            {data.footer_instagram && (
                                <a href={data.footer_instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-all"><Instagram size={16} /></a>
                            )}
                        </div>
                    </div>

                    <div className="space-y-12">
                        <div>
                            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-10 border-b-2 border-[#cc0000] inline-block pb-2">Academics</h4>
                            <ul className="space-y-4 text-slate-400 font-bold uppercase tracking-wider text-xs mb-12">
                                {data.footer_acad_link1_text || data.footer_acad_link2_text || data.footer_acad_link3_text || data.footer_acad_link4_text ? (
                                    [1, 2, 3, 4].map(i => data[`footer_acad_link${i}_text`] && (
                                        <li key={i} className="hover:text-[#cc0000] transition-colors">
                                            <a href={data[`footer_acad_link${i}_url`] || '#!'}>{data[`footer_acad_link${i}_text`]}</a>
                                        </li>
                                    ))
                                ) : (
                                    <>
                                        <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Admission Policy</li>
                                        <li className="hover:text-[#cc0000] cursor-pointer transition-colors"><a href="/research">Research & R&D</a></li>
                                        <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Placement Cells</li>
                                        <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Academic Calendar</li>
                                    </>
                                )}
                            </ul>

                            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-6 inline-block pb-1 border-b border-white/10 italic">Reach Us</h4>
                            <div className="space-y-4 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                                <p className="flex items-start space-x-3 group cursor-default">
                                    <MapPin size={14} className="text-[#cc0000] flex-shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="leading-tight group-hover:text-white transition-colors">{data.contact_address || "Anandanagar, Nischinda, Bally, Howrah, West Bengal 711227"}</span>
                                </p>
                                <p className="flex items-center space-x-3 group cursor-default">
                                    <Phone size={14} className="text-[#cc0000] flex-shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="group-hover:text-white transition-colors">{data.contact_phone || '+91 000 000 0000'}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-10 border-b-2 border-[#cc0000] inline-block pb-2">Top Achievers</h4>
                        <div className="grid grid-cols-4 gap-3">
                            {studentSpotlight.length > 0 && studentSpotlight.map((student, idx) => (
                                <div key={idx} className="group relative">
                                    <div className="aspect-[3/4] rounded-sm overflow-hidden border border-white/10 bg-white/5">
                                        <img 
                                            src={student.image ? getFullUrl(student.image) : "https://placehold.co/100x120/003366/ffffff?text=?"} 
                                            alt={student.name}
                                            className="w-full h-full object-cover transition-all duration-500"
                                        />
                                    </div>
                                    <div className="mt-2 text-[8px] font-black uppercase text-slate-500 group-hover:text-white transition-colors truncate">
                                        {student.name}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-[3px]">
                    <p>{data.footer_copyright || '© 2026 Arya Sabhyata Group of Institutions.'}</p>
                    <p className="mt-4 md:mt-0">{data.footer_managed_by || 'Managed by Palit Education Trust'}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
