import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, CheckCircle, LogOut, GraduationCap, MessageSquare } from 'lucide-react';

const Sidebar = ({ activePage, logout }) => {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-screen">
      <div className="p-6 border-b border-slate-800">
        <img 
          src="/logo-dark.png" alt="Arya Sabhyata" className="h-10 w-auto mb-2" 
          onError={(e) => { e.target.src = "https://placehold.co/120x40/003366/ffffff?text=AS+Group"; }}
        />
        <p className="text-[10px] font-black uppercase text-slate-500 tracking-[3px]">Management Suite</p>
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <Link to="/admin" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'admin' || activePage === 'overview' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Overview</span>
        </Link>
        <Link to="/admin/inquiries" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'inquiries' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <Users className="w-5 h-5" /> <span>Admission Inquiries</span>
        </Link>
        <Link to="/admin/messages" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'messages' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <MessageSquare className="w-5 h-5" /> <span>General Messages</span>
        </Link>

        <Link to="/admin/colleges" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'colleges' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <GraduationCap className="w-5 h-5" /> <span>Colleges & Schools</span>
        </Link>
        <Link to="/admin/events" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'events' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Events Management</span>
        </Link>
        
        <div className="pt-4 pb-2 px-4">
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Website CMS</p>
        </div>
        
        <Link to="/admin/home-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'home-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Home Page</span>
        </Link>
        <Link to="/admin/about-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'about-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <Settings className="w-5 h-5" /> <span>About Page</span>
        </Link>
        <Link to="/admin/gallery-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'gallery-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <Settings className="w-5 h-5" /> <span>Gallery Slider</span>
        </Link>
        <Link to="/admin/placement-page" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'placement-page' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Placement Page</span>
        </Link>
        <Link to="/admin/research-page" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'research-page' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Research Page</span>
        </Link>
        <Link to="/admin/innovation-page" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'innovation-page' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Innovation Page</span>
        </Link>
        <Link to="/admin/student-desk-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'student-desk-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Student Desk</span>
        </Link>
        <Link to="/admin/contact-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'contact-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Contact Page</span>
        </Link>
        <Link to="/admin/footer-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'footer-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <LayoutDashboard className="w-5 h-5" /> <span>Footer Editor</span>
        </Link>

        <div className="pt-4 pb-2 px-4">
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Academic Setup</p>
        </div>

        <Link to="/admin/academic-links" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'academic-links' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <CheckCircle className="w-5 h-5" /> <span>Academic Links</span>
        </Link>
        <Link to="/admin/placement-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'placement-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <CheckCircle className="w-5 h-5" /> <span>Placements Gateway</span>
        </Link>
        <Link to="/admin/research-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'research-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <CheckCircle className="w-5 h-5" /> <span>Research Centers</span>
        </Link>
        <Link to="/admin/journals-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'journals-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <CheckCircle className="w-5 h-5" /> <span>Publication & Journals</span>
        </Link>
        <Link to="/admin/innovations-cms" className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'innovations-cms' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
          <CheckCircle className="w-5 h-5" /> <span>Innovations Hub</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button onClick={logout} className="w-full flex items-center space-x-2 px-4 py-2 text-slate-300 hover:bg-red-900/20 rounded-lg transition-colors">
          <LogOut className="w-4 h-4" /> <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
