
import React, { useState } from 'react';
import { 
  Pill, 
  Plus, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreHorizontal,
  X,
  History,
  PauseCircle,
  Activity
} from 'lucide-react';
import { MOCK_MEDICATIONS } from '../constants';
import { Medication } from '../types';

const Medications: React.FC = () => {
  const [medications, setMedications] = useState<Medication[]>(MOCK_MEDICATIONS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: '',
    startDate: '',
    endDate: '',
    status: 'active' as Medication['status']
  });

  const activeMeds = medications.filter(m => m.status === 'active');
  const otherMeds = medications.filter(m => m.status !== 'active');

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    const newMed: Medication = {
      id: `m${Date.now()}`,
      name: formData.name,
      dosage: formData.dosage,
      frequency: formData.frequency,
      startDate: formData.startDate,
      endDate: formData.endDate || undefined,
      status: formData.status
    };
    setMedications([newMed, ...medications]);
    setIsModalOpen(false);
    setFormData({ name: '', dosage: '', frequency: '', startDate: '', endDate: '', status: 'active' });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Medication Tracking</h2>
          <p className="text-slate-500">Keep track of your active prescriptions and vitamins.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          <Plus size={18} />
          <span>Add Medication</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Active Medications
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {activeMeds.length > 0 ? (
                activeMeds.map((med) => (
                  <MedicationCard key={med.id} medication={med} />
                ))
              ) : (
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-400">
                  No active medications tracked.
                </div>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
              Completed & On-Hold
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {otherMeds.map((med) => (
                <MedicationCard key={med.id} medication={med} />
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-blue-500" />
              Next Reminder
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="p-2 bg-white rounded-lg text-blue-600 font-bold text-center leading-tight">
                  <div className="text-[10px] uppercase">Today</div>
                  <div className="text-lg">PM</div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Atorvastatin</p>
                  <p className="text-xs text-blue-600 font-semibold">Scheduled: 09:00 PM</p>
                </div>
              </div>
              <button className="w-full py-2.5 text-blue-600 text-sm font-bold hover:bg-blue-50 rounded-lg transition-colors">
                View Full Schedule
              </button>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-amber-500 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-amber-800 text-sm">Refill Alert</h4>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  Your prescription for <strong>Atorvastatin</strong> is running low. Please contact Dr. Smith's office for a refill.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Add Medication Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-800">Add New Medication</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddMedication} className="p-6 space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Medication Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Lisinopril"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Dosage</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. 10mg"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.dosage}
                      onChange={(e) => setFormData({...formData, dosage: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Frequency</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Once daily"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.frequency}
                      onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Start Date</label>
                    <input 
                      required
                      type="date" 
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">End Date (Optional)</label>
                    <input 
                      type="date" 
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.endDate}
                      onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
                  <select 
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as Medication['status']})}
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="on-hold">On Hold</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                >
                  Save Medication
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Component for rendering individual medication cards.
const MedicationCard: React.FC<{ medication: Medication }> = ({ medication }) => {
  const getStatusConfig = (status: Medication['status']) => {
    switch(status) {
      case 'active':
        return { 
          bg: 'bg-emerald-50', 
          text: 'text-emerald-700', 
          border: 'border-emerald-100',
          icon: <Activity size={12} className="text-emerald-500" />,
          label: 'Active'
        };
      case 'completed':
        return { 
          bg: 'bg-slate-100', 
          text: 'text-slate-600', 
          border: 'border-slate-200',
          icon: <History size={12} className="text-slate-500" />,
          label: 'Completed'
        };
      case 'on-hold':
        return { 
          bg: 'bg-amber-50', 
          text: 'text-amber-700', 
          border: 'border-amber-100',
          icon: <PauseCircle size={12} className="text-amber-500" />,
          label: 'On Hold'
        };
    }
  };

  const statusConfig = getStatusConfig(medication.status);
  
  return (
    <div className={`bg-white p-5 rounded-2xl border ${medication.status === 'active' ? 'border-slate-200' : 'border-slate-100 opacity-80'} shadow-sm hover:border-blue-300 transition-all flex flex-col md:flex-row md:items-center gap-6 relative group`}>
      <div className="flex items-center gap-4 flex-1">
        <div className={`p-3 rounded-2xl ${medication.status === 'active' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
          <Pill size={24} />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h4 className="font-bold text-slate-900 text-lg leading-tight">{medication.name}</h4>
            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
              {statusConfig.icon}
              {statusConfig.label}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <span>{medication.dosage}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>{medication.frequency}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-x-8 gap-y-1 text-sm border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
        <div className="flex items-center gap-2 text-slate-500">
          <Calendar size={14} className="text-slate-400" />
          <span className="text-xs font-medium">Started: {new Date(medication.startDate).toLocaleDateString()}</span>
        </div>
        {medication.endDate && (
          <div className="flex items-center gap-2 text-slate-500">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-xs font-medium">Ended: {new Date(medication.endDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>

      <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
        <MoreHorizontal size={20} />
      </button>
    </div>
  );
};

export default Medications;
