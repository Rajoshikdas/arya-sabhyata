import React, { useState, useEffect } from 'react';
import api from '../utils/axios'; // Using the axios helper we built earlier
import { useAuth } from './auth/AuthContext';
import * as XLSX from 'xlsx';
import { 
  LayoutDashboard, Users, Search, Filter, 
  Download, Eye, Edit, Trash2, Plus, ChevronDown, Bell, 
  Settings, LogOut, TrendingUp, Calendar, Mail, Phone, 
  MoreVertical, CheckCircle, Clock, XCircle 
} from 'lucide-react';

const AdminPortal = () => {
  const { logout } = useAuth();
  const [activePage, setActivePage] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLeads, setSelectedLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [webContent, setWebContent] = useState({});
  const [savingWeb, setSavingWeb] = useState(false);

  // Live Data State
  const [studentLeads, setStudentLeads] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', email: '', phone: '', program: 'B.Tech (Computer Science)' });
  const [stats, setStats] = useState([
    { label: 'Total Inquiries', value: '0', change: '+0', trend: 'up', icon: Users },
    { label: 'Pending Follow-ups', value: '0', change: '0', trend: 'down', icon: Clock },
    { label: 'Enrolled Students', value: '0', change: '+0', trend: 'up', icon: CheckCircle },
    { label: 'Conversion Rate', value: '0%', change: '0%', trend: 'up', icon: TrendingUp }
  ]);

  // Update Stats when studentLeads change
  useEffect(() => {
    const total = studentLeads.length;
    const pending = studentLeads.filter(l => l.status === 'New').length;
    const enrolled = studentLeads.filter(l => l.status === 'Enrolled').length;
    const rate = total > 0 ? ((enrolled / total) * 100).toFixed(1) : 0;

    setStats([
      { label: 'Total Inquiries', value: total.toString(), change: `+${total}`, trend: 'up', icon: Users },
      { label: 'Pending Follow-ups', value: pending.toString(), change: pending.toString(), trend: 'down', icon: Clock },
      { label: 'Enrolled Students', value: enrolled.toString(), change: `+${enrolled}`, trend: 'up', icon: CheckCircle },
      { label: 'Conversion Rate', value: `${rate}%`, change: `${rate}%`, trend: 'up', icon: TrendingUp }
    ]);
  }, [studentLeads]);

  // 1. Fetch Data on Mount
  useEffect(() => {
    fetchLeads();
    fetchWebContent();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await api.get('/leads/all');
      setStudentLeads(res.data.data);
    } catch (err) {
      console.error("Failed to fetch leads", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWebContent = async () => {
    try {
      const res = await api.get('/content');
      const contentMap = {};
      res.data.data.forEach(item => {
        contentMap[item.key] = item.value;
      });
      setWebContent(contentMap);
    } catch (err) {
      console.error("Failed to fetch web content", err);
    }
  };

  const handleUpdateWebContent = async (e) => {
    e.preventDefault();
    setSavingWeb(true);
    try {
      const updates = Object.keys(webContent).map(key => ({
        key,
        value: webContent[key],
        section: 'general' // Default section
      }));
      await api.post('/content/batch', { updates });
      alert("Website updated successfully!");
    } catch (err) {
      alert("Failed to update website");
    } finally {
      setSavingWeb(false);
    }
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    try {
      await api.post('/leads/submit', newLead);
      setIsModalOpen(false);
      setNewLead({ name: '', email: '', phone: '', program: 'B.Tech (Computer Science)' });
      fetchLeads();
    } catch (err) {
      alert("Failed to add inquiry");
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/leads/${id}`, { status: newStatus });
      fetchLeads(); // Refresh list
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const handleExport = () => {
    if (studentLeads.length === 0) return alert("No data to export");
    
    // Formatting data for Excel
    const dataToExport = studentLeads.map(lead => ({
      'Name': lead.name,
      'Email': lead.email,
      'Phone': lead.phone,
      'Program': lead.program,
      'Status': lead.status,
      'Date': new Date(lead.createdAt).toLocaleDateString()
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inquiries");
    XLSX.writeFile(workbook, "Arya_Sabhyata_Leads.xlsx");
  };

  // 3. Interactive Logic: Delete Lead
  const handleDeleteLead = async (id) => {
    if (window.confirm("Are you sure you want to delete this inquiry?")) {
      try {
        await api.delete(`/leads/${id}`);
        setStudentLeads(studentLeads.filter(lead => lead._id !== id));
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  // Status Badge Helper
  const getStatusBadge = (status) => {
    const statusConfig = {
      'New': { bg: 'bg-blue-100', text: 'text-blue-800', icon: Bell },
      'Contacted': { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Phone },
      'Enrolled': { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      'Rejected': { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle }
    };
    const config = statusConfig[status] || statusConfig['New'];
    const StatusIcon = config.icon;
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <StatusIcon className="w-3 h-3 mr-1" />
        {status}
      </span>
    );
  };

  // Render Logic (Modified to use _id from MongoDB)
  const renderInquiryTable = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {loading ? (
        <div className="p-10 text-center text-slate-500">Loading student data...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Program</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {studentLeads.map((lead) => (
                <tr key={lead._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{lead.name}</div>
                    <div className="text-sm text-slate-500">{lead.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{lead.program}</td>
                  <td className="px-6 py-4">{getStatusBadge(lead.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleUpdateStatus(lead._id, 'Contacted')}
                        className="text-amber-600 hover:text-amber-800" title="Mark Contacted">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteLead(lead._id)}
                        className="text-red-600 hover:text-red-800" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-screen">
        <div className="p-6 border-b border-slate-800">
          <img 
            src="/logo-dark.png" alt="Arya Sabhyata" className="h-10 w-auto mb-2" 
            onError={(e) => { e.target.src = "https://placehold.co/120x40/003366/ffffff?text=AS+Group"; }}
          />
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-[3px]">Management Suite</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => setActivePage('overview')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'overview' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
            <LayoutDashboard className="w-5 h-5" /> <span>Overview</span>
          </button>
          <button onClick={() => setActivePage('inquiries')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'inquiries' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
            <Users className="w-5 h-5" /> <span>Inquiries</span>
          </button>
          <button onClick={() => setActivePage('web')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${activePage === 'web' ? 'bg-amber-600' : 'hover:bg-slate-800'}`}>
            <Settings className="w-5 h-5" /> <span>Web Control</span>
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={logout} className="w-full flex items-center space-x-2 px-4 py-2 text-slate-300 hover:bg-red-900/20 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" /> <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
              {activePage === 'overview' ? 'Institutional Overview' : activePage === 'web' ? 'Website Content Hub' : 'Admissions Management'}
            </h2>
            <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1">Arya Sabhyata Group Portal</p>
          </div>
          {activePage !== 'web' && (
            <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#cc0000] text-white px-6 py-3 rounded-sm font-black uppercase text-xs tracking-widest flex items-center hover:bg-slate-900 transition-all shadow-xl"
            >
              <Plus className="w-4 h-4 mr-2" /> Add New Inquiry
            </button>
            <button 
              onClick={handleExport}
              className="bg-white text-slate-900 border border-slate-200 px-6 py-3 rounded-sm font-black uppercase text-xs tracking-widest flex items-center hover:bg-slate-50 transition-all shadow-sm"
            >
              <Download className="w-4 h-4 mr-2" /> Export Excel
            </button>
          </div>
          )}
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-sm border-l-4 border-[#003366] shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-50 rounded-lg">
                  <stat.icon className="w-5 h-5 text-[#cc0000]" />
                </div>
                <span className={`text-xs font-bold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mb-1">{stat.label}</h3>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {activePage === 'web' ? (
          <div className="bg-white rounded-sm shadow-sm border border-slate-200 p-10">
            <h3 className="text-xl font-black uppercase text-slate-900 mb-8 border-b-4 border-[#cc0000] pb-2 inline-block">Manage Dynamic Sections</h3>
            <form onSubmit={handleUpdateWebContent} className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">News Ticker Headline</label>
                  <input 
                    type="text" 
                    className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                    value={webContent.ticker_news || 'ADMISSIONS OPEN FOR 2026-27 | NEW INDUSTRY COLLABORATIONS ANNOUNCED'}
                    onChange={e => setWebContent({...webContent, ticker_news: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Primary Hero Title</label>
                  <input 
                    type="text" 
                    className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                    value={webContent.hero_title || 'LEGACY IN EXCELLENCE'}
                    onChange={e => setWebContent({...webContent, hero_title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Hero Image URL</label>
                  <input 
                    type="text" 
                    className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4 text-xs"
                    value={webContent.hero_image || 'https://images.unsplash.com/photo-1541339907198-e08756ebafe1?q=80&w=2000&auto=format&fit=crop'}
                    onChange={e => setWebContent({...webContent, hero_image: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Campus Statistics (Years)</label>
                  <input 
                    type="text" 
                    className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                    value={webContent.stats_years || '24'}
                    onChange={e => setWebContent({...webContent, stats_years: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Contact Email</label>
                  <input 
                    type="email" 
                    className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                    value={webContent.contact_email || 'admissions@aryasabhyata.edu.in'}
                    onChange={e => setWebContent({...webContent, contact_email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Contact Phone</label>
                  <input 
                    type="text" 
                    className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                    value={webContent.contact_phone || '+91 98765 43210'}
                    onChange={e => setWebContent({...webContent, contact_phone: e.target.value})}
                  />
                </div>
              </div>

              {/* Academic Section Control */}
              <div className="md:col-span-2 mt-10 border-t border-slate-100 pt-10">
                <h4 className="text-sm font-black uppercase text-[#003366] mb-6">Academic & Programs Control</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Course Section Primary Title</label>
                    <input 
                      type="text" 
                      className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                      value={webContent.course_section_title || 'Academic Programs'}
                      onChange={e => setWebContent({...webContent, course_section_title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Course Section Highlight</label>
                    <input 
                      type="text" 
                      className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4"
                      value={webContent.course_section_highlight || 'Future'}
                      onChange={e => setWebContent({...webContent, course_section_highlight: e.target.value})}
                    />
                  </div>
                   <div className="md:col-span-2">
                    <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">About Section Description</label>
                    <textarea 
                      rows="3"
                      className="w-full border-b-2 border-slate-100 py-3 outline-none focus:border-[#cc0000] font-bold text-sm bg-slate-50 px-4 resize-none"
                      value={webContent.about_description || 'Founded with a vision to revolutionize the academic landscape...'}
                      onChange={e => setWebContent({...webContent, about_description: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 pt-10">
                <button 
                  type="submit" 
                  disabled={savingWeb}
                  className="bg-[#cc0000] text-white px-10 py-4 font-black uppercase text-xs tracking-[4px] shadow-xl hover:bg-slate-900 transition-all disabled:opacity-50"
                >
                  {savingWeb ? 'PUBLISHING CHANGES...' : 'PUBLISH LIVE UPDATES'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          renderInquiryTable()
        )}

        {/* Add Lead Modal */}
        {isModalOpen && (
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
                  </select>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-4 font-black uppercase text-xs tracking-widest hover:bg-[#cc0000] transition-all">Submit Lead</button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPortal;