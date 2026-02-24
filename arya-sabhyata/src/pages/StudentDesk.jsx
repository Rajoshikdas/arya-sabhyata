import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/landing/Header';
import TopBar from '../components/landing/TopBar';
import Footer from '../components/landing/Footer';
import EnquiryModal from '../components/landing/EnquiryModal';
import { User, FileText, Download } from 'lucide-react';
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

    // Parse PDFs
    const studentDeskPdfs = (() => {
        try {
            return content.student_desk_pdfs ? JSON.parse(content.student_desk_pdfs) : [];
        } catch(e) {
            return [];
        }
    })();


    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {!isScrolled && <TopBar data={content} />}
            <Header 
                isScrolled={isScrolled} 
                onApply={() => setIsInquiryOpen(true)}
                logo={content.site_logo}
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


            {/* Notice Board Section */}
            <section className="py-24 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-1">
                            <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">Latest <span className="text-[#cc0000]">Updates</span></h3>
                            <p className="text-slate-500 font-medium mb-8">Stay updated with the latest notifications, circulars and event schedules from the university admin.</p>
                            <Link to="/news-events" className="inline-block bg-slate-900 text-white px-10 py-4 font-black uppercase text-[10px] tracking-[4px] hover:bg-[#cc0000] transition-colors">
                                View News Portal
                            </Link>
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

            {/* Downloads & Circulars Section */}
            {studentDeskPdfs.length > 0 && (
                <section className="py-24 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-16">
                            <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Downloads & <span className="text-[#cc0000]">Circulars</span></h3>
                            <p className="text-slate-500 font-medium max-w-xl mx-auto">Download important documents, notices, syllabi, and circulars published by the university administration.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {studentDeskPdfs.map((pdf, idx) => (
                                <a
                                    key={idx}
                                    href={pdf.url.startsWith('http') ? pdf.url : `https://landing-page-02pm.onrender.com${pdf.url}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group bg-white border border-slate-200 rounded-sm p-6 hover:shadow-xl hover:border-[#cc0000]/30 transition-all duration-300 flex items-start space-x-5"
                                >
                                    <div className="w-14 h-14 bg-[#cc0000]/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[#cc0000] transition-colors duration-300">
                                        <FileText className="w-6 h-6 text-[#cc0000] group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-[#cc0000] transition-colors truncate">
                                            {pdf.title || 'Untitled Document'}
                                        </h4>
                                        <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-3">
                                            {pdf.uploadedAt ? new Date(pdf.uploadedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'PDF Document'}
                                        </p>
                                        <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-[#003366] group-hover:text-[#cc0000] transition-colors">
                                            <Download size={12} className="mr-2" />
                                            Download PDF
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer data={content} />

            <EnquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
        </div>
    );
};

export default StudentDesk;

