import React from 'react';
import { Trash2, CheckCircle, Bell, Phone, XCircle } from 'lucide-react';

const InquiriesTable = ({ studentLeads, loading, handleUpdateStatus, handleDeleteLead }) => {
  const [filter, setFilter] = React.useState('All');

  const filteredLeads = filter === 'All' 
    ? studentLeads 
    : studentLeads.filter(lead => lead.program === filter);

  const programs = ['All', ...new Set(studentLeads.map(l => l.program))];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'New': { bg: 'bg-blue-100', text: 'text-blue-800', icon: Bell },
      'Contacted': { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Phone },
      'Enrolled': { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      'Rejected': { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle }
    };
    const config = statusConfig[status] || statusConfig['New'];
    const StatusIcon = config.icon || Bell;
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <StatusIcon className="w-3 h-3 mr-1" />
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      {/* Filter Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center space-x-4">
            <label className="text-xs font-black uppercase text-slate-500 tracking-widest">Filter by Subject:</label>
            <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 text-xs font-bold outline-none focus:border-[#cc0000]"
            >
                {programs.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
        </div>
        <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
            Showing {filteredLeads.length} of {studentLeads.length} records
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-slate-500">Loading student data...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Contact Details</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Subject / Program</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Message</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Date</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredLeads.length === 0 ? (
                    <tr>
                        <td colSpan="6" className="p-10 text-center text-slate-400 font-bold uppercase text-xs">No records found matching filter</td>
                    </tr>
                ) : filteredLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="text-[11px] text-slate-500 font-medium">{lead.email}</div>
                      <div className="text-[11px] text-[#cc0000] font-black tracking-widest">{lead.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-slate-600 uppercase bg-slate-100 px-2 py-1 rounded-sm border border-slate-200">
                          {lead.program}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600 max-w-xs truncate" title={lead.message}>
                          {lead.message || <span className="text-slate-300 italic">No message</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(lead.status)}</td>
                    <td className="px-6 py-4 font-bold text-[10px] text-slate-500 whitespace-nowrap uppercase tracking-tighter">
                        {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' }) : '---'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end space-x-2">
                        {lead.status !== 'Contacted' && (
                          <button 
                              onClick={() => handleUpdateStatus(lead._id, 'Contacted')}
                              className="bg-slate-100 p-2 rounded-sm text-amber-600 hover:bg-amber-600 hover:text-white transition-all shadow-sm" title="Mark Contacted">
                              <Phone className="w-4 h-4" />
                          </button>
                        )}
                        {lead.status !== 'Enrolled' && (
                          <button 
                              onClick={() => handleUpdateStatus(lead._id, 'Enrolled')}
                              className="bg-slate-100 p-2 rounded-sm text-green-600 hover:bg-green-600 hover:text-white transition-all shadow-sm" title="Mark Enrolled">
                              <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDeleteLead(lead._id)}
                          className="bg-slate-100 p-2 rounded-sm text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm" title="Delete">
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
    </div>
  );
};

export default InquiriesTable;
