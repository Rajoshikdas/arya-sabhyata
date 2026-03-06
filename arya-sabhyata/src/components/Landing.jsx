import React, { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import api from '../utils/axios';

// Sub-components
import TopBar from './landing/TopBar';
import Header from './landing/Header';
import Hero from './landing/Hero';
import CourseSections from './landing/CourseSections';
import GallerySlider from './landing/GallerySlider';
import Affiliations from './landing/Affiliations';
import Events from './landing/Events';
import Footer from './landing/Footer';
import EnquiryModal from './landing/EnquiryModal';
import FounderTalk from './landing/FounderTalk';
import StudentSpotlight from './landing/StudentSpotlight';

const Landing = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isInquiryOpen, setIsInquiryOpen] = useState(false);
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

    const affiliationLogos = (() => {
        try {
            return content.home_affiliations ? JSON.parse(content.home_affiliations) : [];
        } catch(e) {
            return [];
        }
    })();

    const courseCards = (() => {
        try {
            return content.home_course_cards ? JSON.parse(content.home_course_cards) : [];
        } catch(e) {
            return [];
        }
    })();

    const studentSpotlightData = (() => {
        try {
            return content.home_student_spotlight ? JSON.parse(content.home_student_spotlight) : [];
        } catch(e) {
            return [];
        }
    })();


    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
            
            {/* 1. TOP INFO BAR & NEWS TICKER */}
            {!isScrolled && <TopBar data={content} />}

            {/* 2. MAIN NAVIGATION */}
            <Header 
                isScrolled={isScrolled} 
                onApply={() => setIsInquiryOpen(true)}
                logo={content.site_logo}
                colleges={content.colleges_list}
                applyUrl={content.apply_url || ''}
                email={content.contact_email}
                phone={content.contact_phone}
            />

            {/* 3. HERO SLIDER */}
            <Hero data={{ 
                title: content.hero_title, 
                image: content.hero_image,
                video: content.hero_video,
                bgType: content.hero_bg_type,
                badge: content.hero_badge,
                description: content.hero_description,
                btn1Text: content.hero_btn1_text,
                btn2Text: content.hero_btn2_text,
                years: content.stats_years,
                alumni: content.stats_alumni,
                campuses: content.stats_campuses,
                faculty: content.stats_faculty
            }} />

            {/* 5. CONTENT SECTION / FOUNDER TALK */}
            <FounderTalk data={{
                name: content.founder_name,
                role: content.founder_role,
                image: content.founder_image,
                message: content.founder_message,
                badge: content.founder_title_badge,
                years: content.stats_years
            }} />


            {/* 6. COURSE GRID */}
            <CourseSections 
                onInquiry={() => setIsInquiryOpen(true)}
                courses={courseCards}
                data={{ title: content.course_section_title, highlight: content.course_section_highlight }} 
            />

            {/* 7. PHOTO GALLERY SLIDER (Moments of Excellence) */}
            <GallerySlider images={(() => {
                try {
                    return content.gallery_images ? JSON.parse(content.gallery_images) : [];
                } catch(e) {
                    return [];
                }
            })()} />

            {/* 7.2 AFFILIATIONS */}
            <Affiliations logos={affiliationLogos} />

            {/* 7.3 EVENTS */}
            <Events />

            {/* 8. FOOTER */}
            <Footer data={{...content, student_spotlight: studentSpotlightData}} />

            {/* 9. ADMISSION ENQUIRY TAB (Techno India Style) */}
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
