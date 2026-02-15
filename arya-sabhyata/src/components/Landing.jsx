import React, { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import api from '../utils/axios';

// Sub-components
import TopBar from './landing/TopBar';
import Header from './landing/Header';
import Hero from './landing/Hero';
import ProgramGrid from './landing/ProgramGrid';
import HomeAbout from './landing/HomeAbout';
import CourseSections from './landing/CourseSections';
import Footer from './landing/Footer';
import EnquiryModal from './landing/EnquiryModal';

const Landing = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [content, setContent] = useState({});

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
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

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
            
            {/* 1. TOP INFO BAR & NEWS TICKER */}
            {!isScrolled && <TopBar data={{ news: content.ticker_news, email: content.contact_email, phone: content.contact_phone }} />}

            {/* 2. MAIN NAVIGATION */}
            <Header 
                isScrolled={isScrolled} 
                mobileMenuOpen={mobileMenuOpen} 
                setMobileMenuOpen={setMobileMenuOpen} 
                onApply={() => setIsInquiryOpen(true)}
            />

            {/* 3. HERO SLIDER */}
            <Hero data={{ title: content.hero_title, image: content.hero_image }} />

            {/* 4. COLORED BOX GRID */}
            <ProgramGrid />

            {/* 5. CONTENT SECTION / ABOUT */}
            <HomeAbout data={{ years: content.stats_years, description: content.about_description }} />

            {/* 6. COURSE GRID */}
            <CourseSections data={{ title: content.course_section_title, highlight: content.course_section_highlight }} />

            {/* 7. COMPREHENSIVE FOOTER */}
            <Footer data={{ email: content.contact_email, phone: content.contact_phone }} />

            {/* 8. ADMISSION ENQUIRY TAB (Techno India Style) */}
            <button 
                onClick={() => setIsInquiryOpen(true)}
                className="fixed right-0 top-1/2 -translate-y-1/2 bg-[#cc0000] text-white py-6 px-3 flex flex-col items-center space-y-4 rounded-l-md shadow-2xl z-40 hover:bg-[#003366] transition-all group border-b-4 border-amber-400"
            >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
                <span className="[writing-mode:vertical-lr] rotate-180 uppercase font-black text-[10px] tracking-[4px]">Admission Enquiry</span>
            </button>

            {/* 9. MODAL INQUIRY FORM */}
            <EnquiryModal 
                isOpen={isInquiryOpen} 
                onClose={() => setIsInquiryOpen(false)} 
            />
        </div>
    );
};

export default Landing;
