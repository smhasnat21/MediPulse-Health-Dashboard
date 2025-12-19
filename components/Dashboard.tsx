
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Heart, 
  Wind, 
  Droplets, 
  Scale, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus
} from 'lucide-react';
import { MOCK_VITALS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Health Overview</h2>
        <p className="text-slate-500">Welcome back, John. Here is your health status for today.</p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <VitalCard 
          icon={<Heart className="text-red-500" />} 
          label="Heart Rate" 
          value="72" 
          unit="bpm" 
          trend="down" 
          trendValue="2%" 
          color="bg-red-50"
        />
        <VitalCard 
          icon={<Droplets className="text-blue-500" />} 
          label="Blood Pressure" 
          value="120/80" 
          unit="mmHg" 
          trend="stable" 
          trendValue="0%" 
          color="bg-blue-50"
        />
        <VitalCard 
          icon={<Wind className="text-emerald-500" />} 
          label="Oxygen Level" 
          value="98" 
          unit="%" 
          trend="up" 
          trendValue="1%" 
          color="bg-emerald-50"
        />
        <VitalCard 
          icon={<Scale className="text-amber-500" />} 
          label="Body Weight" 
          value="76.4" 
          unit="kg" 
          trend="down" 
          trendValue="0.5kg" 
          color="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Heart Rate & Oxygen Trend</h3>
            <select className="bg-slate-50 border-none rounded-lg text-sm px-3 py-1 outline-none text-slate-600">
              <option>Today</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_VITALS}>
                <defs>
                  <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="timestamp" stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="heartRate" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" />
                <Line type="monotone" dataKey="oxygen" stroke="#10b981" strokeWidth={3} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions / Upcoming */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6">Upcoming Appointments</h3>
          <div className="space-y-4 flex-1">
            <AppointmentItem 
              doctor="Dr. Angela Yu"
              specialty="Cardiologist"
              date="Tomorrow, 10:30 AM"
              image="https://picsum.photos/seed/doc1/100/100"
            />
            <AppointmentItem 
              doctor="Dr. James Wilson"
              specialty="GP"
              date="Oct 12, 02:00 PM"
              image="https://picsum.photos/seed/doc2/100/100"
            />
          </div>
          <button className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
            <Plus size={18} />
            <span>Book New Appointment</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const VitalCard: React.FC<{
  icon: React.ReactNode, 
  label: string, 
  value: string, 
  unit: string, 
  trend: 'up' | 'down' | 'stable', 
  trendValue: string,
  color: string
}> = ({ icon, label, value, unit, trend, trendValue, color }) => (
  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-200 transition-all group">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-xl ${color}`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-medium ${
        trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-slate-500'
      }`}>
        {trend === 'up' && <ArrowUpRight size={14} />}
        {trend === 'down' && <ArrowDownRight size={14} />}
        {trendValue}
      </div>
    </div>
    <p className="text-slate-500 text-sm font-medium">{label}</p>
    <div className="flex items-baseline gap-1 mt-1">
      <span className="text-2xl font-bold text-slate-900">{value}</span>
      <span className="text-slate-400 text-sm">{unit}</span>
    </div>
  </div>
);

const AppointmentItem: React.FC<{ doctor: string, specialty: string, date: string, image: string }> = ({ doctor, specialty, date, image }) => (
  <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
    <img src={image} alt={doctor} className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm" />
    <div className="flex-1 min-w-0">
      <h4 className="text-sm font-bold text-slate-800 truncate">{doctor}</h4>
      <p className="text-xs text-slate-500">{specialty}</p>
      <p className="text-[10px] text-blue-600 font-semibold mt-1 uppercase tracking-wider">{date}</p>
    </div>
  </div>
);

export default Dashboard;
