import React from 'react';
import { Menu, ChevronRight, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = ({ isScrolled, mobileMenuOpen, setMobileMenuOpen, onApply }) => {
    return (
        <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl translate-y-0' : 'bg-white py-1'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-24">
                <div className="flex items-center space-x-5">
                    <Link to="/">
                        <img 
                            src="/logo-light.png" alt="Arya Sabhyata" className="h-[75px] sm:h-[90px] w-auto object-contain"
                            onError={(e) => { e.target.src = "https://placehold.co/240x80/ffffff/cc0000?text=Arya+Sabhyata+Group"; }}
                        />
                    </Link>
                    <div className="hidden xl:block border-l border-slate-200 h-16 ml-2 pl-5">
                        <img 
                            src="/logo-square.png" alt="Badge" className="h-16 w-auto shadow-sm"
                            onError={(e) => { e.target.style.display = "none"; }}
                        />
                    </div>
                </div>
                
                <div className="hidden lg:flex items-center space-x-1 uppercase text-[12px] font-bold">
                    <Link to="/" className="px-4 py-2 hover:text-[#cc0000] transition-colors">Home</Link>
                    <div className="group relative text-slate-800">
                        <button className="px-4 py-2 hover:text-[#cc0000] flex items-center">Our Group <ChevronRight size={12} className="rotate-90 ml-1" /></button>
                        <div className="absolute top-full left-0 w-48 bg-white shadow-2xl invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all border-t-4 border-[#cc0000] z-[100]">
                            <Link to="/about#heritage" className="block px-4 py-3 hover:bg-slate-50 border-b border-slate-100">Our Heritage</Link>
                            <Link to="/about#management" className="block px-4 py-3 hover:bg-slate-50 border-b border-slate-100">Management</Link>
                            <Link to="/about#vision" className="block px-4 py-3 hover:bg-slate-50">Vision & Mission</Link>
                        </div>
                    </div>
                    <Link to="/engineering" className="px-4 py-2 hover:text-[#cc0000] transition-colors">Engineering</Link>
                    <Link to="/management" className="px-4 py-2 hover:text-[#cc0000] transition-colors">Management</Link>
                    <Link to="/placements" className="px-4 py-2 hover:text-[#cc0000] transition-colors">Placement</Link>
                    <button 
                        onClick={onApply}
                        className="ml-4 bg-[#cc0000] text-white px-6 py-2.5 flex items-center hover:bg-[#003366] transition-colors shadow-lg"
                    >
                        <Send size={14} className="mr-2" /> APPLY ONLINE
                    </button>
                </div>

                <button className="lg:hidden text-[#cc0000]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    <Menu size={32} />
                </button>
            </div>
        </nav>
    );
};

export default Header;
