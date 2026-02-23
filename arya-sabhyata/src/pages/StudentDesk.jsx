import React, { useState, useEffect } from 'react';
import Header from '../components/landing/Header';
import TopBar from '../components/landing/TopBar';
import Footer from '../components/landing/Footer';
import EnquiryModal from '../components/landing/EnquiryModal';
import { User, Book, GraduationCap, Calendar, FileText, ClipboardList, Laptop, Bell } from 'lucide-react';
import api from '../utils/axios';

const StudentDesk = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
    const [content, setContent] = useState({});

    useEffect(() => {
        window.scrollTo(0, 0);
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        fetchContent();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const fetchContent = async () => {
        try {
            const res = await api.get('/content');
            const contentMap = {};
            res.data.data.forEach(item => {
                contentMap[item.key] = item.value;
            });
            setContent(contentMap);
        } catch (err) {
            console.error("Failed to load web content", err);
        }
    };

    const modules = [
        { name: 'Student ERP Login', icon: User, color: 'bg-blue-600', description: 'Access attendance, fees, and marks.' },
        { name: 'Digital Library', icon: Book, color: 'bg-[#cc0000]', description: 'E-books, journals and research papers.' },
        { name: 'LMS - Learning Management', icon: Laptop, color: 'bg-green-600', description: 'Course materials and online assignments.' },
        { name: 'Exam Portal', icon: FileText, color: 'bg-amber-600', description: 'Results, admit cards and schedules.' },
        { name: 'Training & Placements', icon: GraduationCap, color: 'bg-slate-900', description: 'Career guidance and drive registrations.' },
        { name: 'Academic Calendar', icon: Calendar, color: 'bg-purple-600', description: 'Holiday list and session events.' },
        { name: 'Scholarship Details', icon: ClipboardList, color: 'bg-teal-600', description: 'Government and institutional aid.' },
        { name: 'Student Feedback', icon: Bell, color: 'bg-rose-600', description: 'Grievance and quality improvement portal.' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {!isScrolled && <TopBar data={{ news: content.ticker_news, email: content.contact_email, phone: content.contact_phone }} />}
            <Header 
                isScrolled={isScrolled} 
                setMobileMenuOpen={() => {}} 
                onApply={() => setIsInquiryOpen(true)}
                email={content.contact_email}
                phone={content.contact_phone}
                applyUrl={content.apply_url}
                colleges={content.colleges_list}
                placements={content.placements_list}
                research={content.research_list}
                journals={content.journals_list}
                innovations={content.innovations_list}
            />

            {/* Hero Section */}
            <header className="relative h-[400px] bg-slate-900 flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-[#003366]/90 z-10"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-20 w-full text-center">
                    <div className="bg-amber-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                        <User size={32} className="text-[#003366]" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                        {content.student_desk_title || 'Student Desk'}
                    </h1>
                    <p className="text-slate-400 font-bold uppercase tracking-[8px] text-xs">
                        {content.student_desk_desc || 'Empowering Digital Learning'}
                    </p>
                </div>
            </header>

            {/* Portal Grid */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#cc0000] opacity-[0.02] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {modules.map((m, i) => (
                            <div key={i} className="bg-white p-8 group hover:shadow-2xl transition-all duration-500 border-b-4 border-slate-100 hover:border-[#cc0000] cursor-pointer">
                                <div className={`${m.color} w-14 h-14 flex items-center justify-center text-white rounded-sm mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                                    <m.icon size={24} />
                                </div>
                                <h4 className="text-lg font-black uppercase text-slate-900 mb-3 tracking-tighter">{m.name}</h4>
                                <p className="text-slate-500 text-xs font-medium leading-relaxed uppercase tracking-wider">{m.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Notice Board Section */}
            <section className="py-24 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-1">
                            <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">Latest <span className="text-[#cc0000]">Updates</span></h3>
                            <p className="text-slate-500 font-medium mb-8">Stay updated with the latest notifications, circulars and event schedules from the university admin.</p>
                            <button className="bg-slate-900 text-white px-10 py-4 font-black uppercase text-[10px] tracking-[4px] hover:bg-[#cc0000] transition-colors">
                                View News Portal
                            </button>
                        </div>
                        <div className="lg:col-span-2 space-y-4">
                            {(content.student_desk_ticker || '').split('|').filter(t => t.trim()).length > 0 ? (
                                content.student_desk_ticker.split('|').map((n, i) => (
                                    <div key={i} className="flex items-center p-6 bg-slate-50 rounded-sm hover:bg-white hover:shadow-md transition-all border-l-4 border-amber-400">
                                        <div className="text-[10px] font-black uppercase text-slate-400 w-24 border-r border-slate-200 mr-6">Latest</div>
                                        <div className="font-bold text-slate-800 text-sm">{n.trim()}</div>
                                    </div>
                                ))
                            ) : (
                                [
                                    { date: '23 Feb 2026', title: 'Admit Cards for End Term Exams released.' },
                                    { date: '21 Feb 2026', title: 'Circular regarding Annual Tech fest registration.' },
                                    { date: '18 Feb 2026', title: 'New policy for Internal assessment submission.' },
                                    { date: '14 Feb 2026', title: 'Placement drive for TCS and Infosys – Batch 2026.' }
                                ].map((n, i) => (
                                    <div key={i} className="flex items-center p-6 bg-slate-50 rounded-sm hover:bg-white hover:shadow-md transition-all border-l-4 border-amber-400">
                                        <div className="text-[10px] font-black uppercase text-slate-400 w-24 border-r border-slate-200 mr-6">{n.date}</div>
                                        <div className="font-bold text-slate-800 text-sm">{n.title}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Footer data={{ 
                phone: content.contact_phone, 
                email: content.contact_email,
                address: content.contact_address
            }} />

            <EnquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
        </div>
    );
};

export default StudentDesk;
