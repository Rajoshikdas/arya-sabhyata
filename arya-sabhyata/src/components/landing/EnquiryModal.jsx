import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import api from '../../utils/axios';

const EnquiryModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', program: 'B.Tech (Computer Science)' });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/leads/submit', formData);
            setSubmitted(true);
            setFormData({ name: '', email: '', phone: '', program: 'B.Tech (Computer Science)' });
            setTimeout(() => {
                setSubmitted(false);
                onClose();
            }, 3000);
        } catch (err) {
            alert('Submission failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[#003366]/90 backdrop-blur-sm" onClick={onClose}></div>
            <div className="bg-white max-w-lg w-full rounded-sm shadow-2xl overflow-hidden relative z-10 animate-scaleIn">
                <div className="bg-[#cc0000] p-6 text-white flex justify-between items-center">
                    <h3 className="text-xl font-black uppercase tracking-wider">Admission Inquiry</h3>
                    <button onClick={onClose} className="hover:rotate-90 transition-transform"><X size={24} /></button>
                </div>
                
                <div className="p-10">
                    {submitted ? (
                        <div className="text-center py-10 space-y-4">
                            <CheckCircle2 size={64} className="text-green-500 mx-auto" strokeWidth={3} />
                            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Applied Successfully!</h2>
                            <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">A counselor will be in touch shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <input 
                                    type="text" required placeholder="STUDENT FULL NAME"
                                    className="w-full border-b-2 border-slate-200 py-3 text-xs font-black placeholder-slate-300 outline-none focus:border-[#cc0000] tracking-widest uppercase"
                                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <input 
                                    type="email" required placeholder="EMAIL ADDR"
                                    className="w-full border-b-2 border-slate-200 py-3 text-xs font-black placeholder-slate-300 outline-none focus:border-[#cc0000] tracking-widest uppercase"
                                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                                />
                                <input 
                                    type="tel" required placeholder="MOBILE NO"
                                    className="w-full border-b-2 border-slate-200 py-3 text-xs font-black placeholder-slate-300 outline-none focus:border-[#cc0000] tracking-widest uppercase"
                                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                            <div>
                                <select 
                                    className="w-full border-b-2 border-slate-200 py-3 text-xs font-black text-slate-700 outline-none focus:border-[#cc0000] tracking-widest uppercase bg-transparent"
                                    value={formData.program} onChange={e => setFormData({...formData, program: e.target.value})}
                                >
                                    <option>B.Tech (Computer Science)</option>
                                    <option>B.Tech (IT)</option>
                                    <option>MBA (Management)</option>
                                    <option>Diploma Programs</option>
                                </select>
                            </div>
                            <button 
                                type="submit" disabled={loading}
                                className="w-full bg-[#cc0000] text-white py-4 font-black uppercase text-[12px] tracking-[4px] shadow-xl hover:bg-[#003366] transition-all disabled:opacity-50"
                            >
                                {loading ? 'SUBMITTING...' : 'SUBMIT NOW'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EnquiryModal;
