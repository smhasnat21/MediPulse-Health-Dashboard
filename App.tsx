
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Records from './components/Records';
import HealthAssistant from './components/HealthAssistant';
import Medications from './components/Medications';
import { AppSection } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.Dashboard);

  const renderContent = () => {
    switch (activeSection) {
      case AppSection.Dashboard:
        return <Dashboard />;
      case AppSection.Records:
        return <Records />;
      case AppSection.Medications:
        return <Medications />;
      case AppSection.Assistant:
        return <HealthAssistant />;
      case AppSection.Profile:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white rounded-2xl shadow-sm border border-slate-200">
             <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mb-6 overflow-hidden border-4 border-white shadow-lg">
                <img src="https://picsum.photos/seed/patient/200/200" alt="Profile" className="w-full h-full object-cover" />
             </div>
             <h2 className="text-2xl font-bold text-slate-800">John Doe</h2>
             <p className="text-slate-500 mb-6">Patient Since June 2021 • Male • 34 Years</p>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl mb-8">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Height</p>
                  <p className="font-bold text-slate-800">182 cm</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Weight</p>
                  <p className="font-bold text-slate-800">76.4 kg</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Blood</p>
                  <p className="font-bold text-slate-800">O Positive</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">BMI</p>
                  <p className="font-bold text-slate-800">23.1</p>
                </div>
             </div>

             <div className="w-full max-w-2xl space-y-4 text-left">
                <h4 className="font-bold text-slate-800 px-1">Known Allergies</h4>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">Peanuts</span>
                  <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold">Penicillin</span>
                </div>
                
                <h4 className="font-bold text-slate-800 px-1 mt-6">Emergency Contact</h4>
                <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">Jane Doe (Wife)</p>
                    <p className="text-sm text-slate-500">+1 (555) 123-4567</p>
                  </div>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold">Call Now</button>
                </div>
             </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeSection={activeSection} onNavigate={setActiveSection}>
      {renderContent()}
    </Layout>
  );
};

export default App;
