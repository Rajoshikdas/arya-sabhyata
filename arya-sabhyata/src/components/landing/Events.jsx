import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Loader2 } from 'lucide-react';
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
        <section className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <p className="text-[#cc0000] font-black uppercase text-[10px] tracking-[6px] mb-4">Latest Happenings</p>
                        <h2 className="text-5xl font-black text-[#003366] uppercase tracking-tighter italic">
                            Institutional <span className="text-[#cc0000]">Events</span>
                        </h2>
                    </div>
                    <Link to="/news-events" className="flex items-center text-[#003366] font-black uppercase text-[10px] tracking-widest hover:text-[#cc0000] transition-colors mb-2">
                        View All Updates <ArrowRight size={16} className="ml-2" />
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-10 h-10 animate-spin text-slate-200" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {events.map((event, idx) => (
                            <div key={idx} className="group bg-slate-50 border border-slate-100 rounded-sm overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="aspect-[16/10] bg-slate-200 overflow-hidden relative">
                                    <div className={`absolute top-0 right-0 z-10 px-3 py-1 text-[7px] font-black uppercase text-white tracking-widest ${
                                        event.category === 'News' ? 'bg-blue-600' : 
                                        event.category === 'Notice' ? 'bg-amber-500' : 
                                        'bg-slate-900'
                                    }`}>
                                        {event.category || 'Event'}
                                    </div>
                                    <img 
                                        src={getFullUrl(event.image)} 
                                        alt={event.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 bg-white px-3 py-2 text-center shadow-lg">
                                        <span className="block text-lg font-black text-[#cc0000] leading-none">
                                            {new Date(event.date).getDate()}
                                        </span>
                                        <span className="block text-[8px] font-black text-slate-500 uppercase tracking-widest mt-1">
                                            {new Date(event.date).toLocaleString('default', { month: 'short' })}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex items-center gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">
                                        <span className="flex items-center"><Calendar size={12} className="mr-1 text-[#cc0000]" /> {new Date(event.date).getFullYear()}</span>
                                        {event.location && <span className="flex items-center"><MapPin size={12} className="mr-1 text-[#cc0000]" /> {event.location}</span>}
                                    </div>
                                    <h4 className="text-xl font-black text-[#003366] uppercase tracking-tight mb-4 group-hover:text-[#cc0000] transition-colors line-clamp-2">
                                        {event.title}
                                    </h4>
                                    <p className="text-slate-500 font-bold text-xs uppercase tracking-tight leading-relaxed line-clamp-3 mb-6">
                                        {event.description}
                                    </p>
                                    <div className="mt-auto">
                                        <Link to="/news-events" className="text-[10px] font-black uppercase tracking-[3px] text-[#003366] flex items-center group/btn hover:text-[#cc0000] transition-colors">
                                            Know More <ArrowRight size={14} className="ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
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
