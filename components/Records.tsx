
import React from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Calendar, 
  User, 
  Filter,
  MoreVertical,
  ClipboardList
} from 'lucide-react';
import { MOCK_RECORDS } from '../constants';

const Records: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Medical Records</h2>
          <p className="text-slate-500">Access and download your lab reports, prescriptions, and scans.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all shadow-sm">
          <Filter size={16} />
          <span>Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_RECORDS.map((record) => (
          <div key={record.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 transition-all group shadow-sm flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ClipboardList size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">{record.name}</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    {new Date(record.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User size={14} className="text-slate-400" />
                    {record.provider}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    record.type === 'Lab Result' ? 'bg-purple-100 text-purple-700' : 
                    record.type === 'Radiology' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {record.type}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600 line-clamp-2 md:max-w-xl">{record.summary}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 justify-end">
              <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-all" title="View details">
                <ExternalLink size={20} />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-all" title="Download PDF">
                <Download size={20} />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-100">
        <div>
          <h3 className="text-xl font-bold mb-2">Need to share these with a doctor?</h3>
          <p className="text-blue-100 text-sm max-w-md">Generate a temporary secure link or a printed summary for your next consultation with just one click.</p>
        </div>
        <button className="whitespace-nowrap px-8 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg">
          Generate Sharing Link
        </button>
      </div>
    </div>
  );
};

export default Records;
