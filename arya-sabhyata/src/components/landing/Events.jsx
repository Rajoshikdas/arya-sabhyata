import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import api from '../../utils/axios';
import getFullUrl from '../../utils/formatUrl';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await api.get('/events/active');
                setEvents(res.data.data.slice(0, 3)); // show top 3
            } catch (err) {
                console.error("Failed to fetch events", err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    if (!loading && events.length === 0) return null;

    return (
        <section className="py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <Sparkles size={16} className="text-[#cc0000]" />
                            <p className="text-[#cc0000] font-black uppercase text-[10px] tracking-[6px]">News & Insights</p>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-[#003366] uppercase tracking-tighter leading-none">
                            Institutional <span className="text-[#cc0000]">Pulse.</span>
                        </h2>
                    </div>
                    <Link to="/news-events" className="group flex items-center bg-white px-8 py-4 rounded-full border border-slate-200 text-[#003366] font-black uppercase text-[10px] tracking-widest hover:border-[#cc0000] hover:text-[#cc0000] transition-all duration-300 shadow-sm hover:shadow-md mb-2">
                        View All Stories <ArrowRight size={16} className="ml-3 group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center py-24">
                        <Loader2 className="w-12 h-12 animate-spin text-[#cc0000]" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {events.map((event, idx) => (
                            <div key={idx} className="group flex flex-col h-full bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:border-[#cc0000]/20 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700">
                                {/* Image Container */}
                                <div className="aspect-[1.2/1] bg-slate-100 overflow-hidden relative">
                                    <div className={`absolute top-6 right-6 z-20 px-4 py-1.5 rounded-full text-[8px] font-black uppercase text-white tracking-widest shadow-xl backdrop-blur-md ${
                                        event.category === 'News' ? 'bg-blue-600/90' : 
                                        event.category === 'Notice' ? 'bg-amber-500/90' : 
                                        'bg-slate-900/90'
                                    }`}>
                                        {event.category || 'Event'}
                                    </div>
                                    <img 
                                        src={getFullUrl(event.image)} 
                                        alt={event.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    
                                    {/* Glass Date Badge */}
                                    <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-5 py-4 rounded-2xl shadow-2xl flex flex-col items-center min-w-[70px] border border-white/50">
                                        <span className="text-2xl font-black text-[#cc0000] leading-none">
                                            {new Date(event.date).getDate()}
                                        </span>
                                        <span className="text-[9px] font-black text-slate-900 uppercase tracking-widest mt-1">
                                            {new Date(event.date).toLocaleString('default', { month: 'short' })}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Details */}
                                <div className="p-10 flex-1 flex flex-col">
                                    <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-6">
                                        <span className="flex items-center"><Calendar size={14} className="mr-2 text-[#cc0000]" /> {new Date(event.date).getFullYear()}</span>
                                        {event.location && (
                                            <span className="flex items-center max-w-[120px] truncate">
                                                <MapPin size={14} className="mr-2 text-[#cc0000]" /> {event.location}
                                            </span>
                                        )}
                                    </div>
                                    
                                    <h4 className="text-2xl font-black text-[#003366] uppercase tracking-tighter mb-5 leading-tight group-hover:text-[#cc0000] transition-colors line-clamp-2">
                                        {event.title}
                                    </h4>
                                    
                                    <p className="text-slate-500 font-medium text-sm leading-relaxed line-clamp-3 mb-8">
                                        {event.description}
                                    </p>
                                    
                                    <div className="mt-auto pt-6 border-t border-slate-50">
                                        <Link to="/news-events" className="group/btn inline-flex items-center text-[11px] font-black uppercase tracking-[4px] text-[#003366] hover:text-[#cc0000] transition-colors">
                                            Read Full Article 
                                            <div className="ml-3 w-8 h-8 rounded-full bg-slate-50 group-hover/btn:bg-[#cc0000]/10 flex items-center justify-center transition-colors">
                                                <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Events;
