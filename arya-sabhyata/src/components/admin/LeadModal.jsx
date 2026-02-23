import React from 'react';
import { XCircle } from 'lucide-react';

const LeadModal = ({ isModalOpen, setIsModalOpen, handleAddLead, newLead, setNewLead }) => {
  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
      <div className="bg-white max-w-md w-full rounded-sm shadow-2xl relative z-10 animate-scaleIn">
        <div className="bg-[#cc0000] p-6 text-white flex justify-between items-center">
          <h3 className="text-xl font-black uppercase tracking-widest">Manual Entry</h3>
          <button onClick={() => setIsModalOpen(false)}><XCircle size={24} /></button>
        </div>
        <form onSubmit={handleAddLead} className="p-8 space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Student Name</label>
            <input type="text" required className="w-full border-b-2 border-slate-100 py-2 outline-none focus:border-[#cc0000] font-bold text-sm" value={newLead.name} onChange={e => setNewLead({...newLead, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Email Address</label>
            <input type="email" required className="w-full border-b-2 border-slate-100 py-2 outline-none focus:border-[#cc0000] font-bold text-sm" value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})} />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Phone Number</label>
            <input type="tel" required className="w-full border-b-2 border-slate-100 py-2 outline-none focus:border-[#cc0000] font-bold text-sm" value={newLead.phone} onChange={e => setNewLead({...newLead, phone: e.target.value})} />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Program</label>
            <select className="w-full border-b-2 border-slate-100 py-2 outline-none focus:border-[#cc0000] font-bold text-sm" value={newLead.program} onChange={e => setNewLead({...newLead, program: e.target.value})}>
              <option>B.Tech (Computer Science)</option>
              <option>B.Tech (IT)</option>
              <option>MBA (Management)</option>
              <option>Diploma Programs</option>
              <option>General Inquiry</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Message / Note</label>
            <textarea className="w-full border border-slate-100 p-2 outline-none focus:border-[#cc0000] font-bold text-sm resize-none" rows="3" value={newLead.message || ''} onChange={e => setNewLead({...newLead, message: e.target.value})} placeholder="Additional details..."></textarea>
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white py-4 font-black uppercase text-xs tracking-widest hover:bg-[#cc0000] transition-all">Submit Lead</button>
        </form>
      </div>
    </div>
  );
};

export default LeadModal;
