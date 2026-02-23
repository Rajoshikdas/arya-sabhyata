import React from 'react';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = ({ data = {} }) => {
    return (
        <footer className="bg-slate-900 border-t-8 border-[#cc0000] pt-24 pb-12 text-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    <div className="space-y-8">
                        <div className="flex items-center space-x-4">
                            <img src="/logo-dark.png" alt="Arya Sabhyata" className="h-16 w-auto" 
                                onError={(e) => { e.target.src = "https://placehold.co/180x60/003366/ffffff?text=AS+Group"; }}
                            />
                            <img src="/logo-square.png" alt="Seal" className="h-16 w-auto border border-white/10 p-1" 
                                onError={(e) => { e.target.style.display = "none"; }}
                            />
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed font-medium">
                            Arya Sabhyata Group is a leading provider of multi-disciplinary education, providing a pathway to global employability and thought leadership.
                        </p>
                        <div className="flex space-x-3">
                            <a href="#!" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-all"><Facebook size={16} /></a>
                            <a href="#!" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-all"><Twitter size={16} /></a>
                            <a href="#!" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-all"><Instagram size={16} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-10 border-b-2 border-[#cc0000] inline-block pb-2">Institutional</h4>
                        <ul className="space-y-4 text-sm text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Our Universities</li>
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Engineering Colleges</li>
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Business Schools</li>
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Healthcare & Sciences</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-10 border-b-2 border-[#cc0000] inline-block pb-2">Academics</h4>
                        <ul className="space-y-4 text-sm text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Admission Policy</li>
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Research & R&D</li>
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Placement Cells</li>
                            <li className="hover:text-[#cc0000] cursor-pointer transition-colors">Academic Calendar</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-10 border-b-2 border-[#cc0000] inline-block pb-2">Reach Us</h4>
                        <div className="space-y-6 text-sm text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                            <p className="flex items-start space-x-3">
                                <MapPin size={18} className="text-[#cc0000] flex-shrink-0" />
                                <span>{data.address || 'Sector-V, Salt Lake City, Kolkata - 700091, India'}</span>
                            </p>
                            <p className="flex items-center space-x-3">
                                <Phone size={18} className="text-[#cc0000]" />
                                <span>{data.phone || '+91 91234 56789'}</span>
                            </p>
                            <p className="flex items-center space-x-3">
                                <Mail size={18} className="text-[#cc0000]" />
                                <span>{data.email || 'admissions@aryasabhyata.edu.in'}</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-[3px]">
                    <p>© 2026 Arya Sabhyata Group of Institutions. Corporate Design.</p>
                    <p className="mt-4 md:mt-0">Managed by Palit Education Trust</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
