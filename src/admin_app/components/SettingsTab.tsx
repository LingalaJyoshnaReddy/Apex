import { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Globe, 
  Palette, 
  ChevronRight, 
  Save,
  Key,
  Smartphone,
  Mail,
  Eye,
  LogOut,
  Sliders
} from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsTabProps {
  onNotify?: (msg: string) => void;
}

export default function SettingsTab({ onNotify }: SettingsTabProps) {
  const [activeSection, setActiveSection] = useState('account');

  const sections = [
    { id: 'account', label: 'Account Profile', icon: User, description: 'Personal details and identity management' },
    { id: 'security', label: 'Security & Access', icon: Shield, description: 'Password, 2FA and login sessions' },
    { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Manage alert preferences and frequencies' },
    { id: 'billing', label: 'Billing & Tiers', icon: CreditCard, description: 'Subscription plans and payment methods' },
    { id: 'display', label: 'Display & UI', icon: Palette, description: 'Interface themes and accessibility' },
    { id: 'integrations', label: 'Integrations', icon: Globe, description: 'Connect third-party services and APIs' }
  ];

  const handleSave = () => {
    onNotify?.("System configuration updated successfully!");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start h-full min-h-[600px]">
      
      {/* 1. Sidebar Navigation - Settings Categories */}
      <div className="w-full lg:w-72 space-y-2">
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-2xl transition-all text-left group ${
                isActive 
                  ? 'bg-purple-950 text-white shadow-xl shadow-purple-950/20' 
                  : 'bg-white/40 backdrop-blur-md border border-white/50 text-purple-950/60 hover:text-purple-950 hover:bg-white/60'
              }`}
            >
              <div className={`p-2 rounded-xl transition-colors ${
                isActive ? 'bg-white/10' : 'bg-purple-950/5 group-hover:bg-purple-950/10'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <h4 className="text-[11px] font-black uppercase tracking-wider">{section.label}</h4>
                <p className={`text-[9px] mt-0.5 font-medium line-clamp-1 ${
                  isActive ? 'text-white/60' : 'text-purple-950/40'
                }`}>
                  {section.description}
                </p>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${
                isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
              }`} />
            </button>
          );
        })}

        <div className="pt-4 mt-4 border-t border-purple-950/10">
          <button 
            onClick={() => {
              localStorage.removeItem('bank_user');
              window.location.href = '/';
            }}
            className="w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-rose-600 font-bold text-[10px] uppercase tracking-widest hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout Securely
          </button>
        </div>
      </div>

      {/* 2. Main Settings Panel Content Area */}
      <div className="flex-1 bg-white/30 backdrop-blur-xl border border-white/50 rounded-3xl p-6 lg:p-8 shadow-xl shadow-purple-950/5">
        
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-purple-950/10">
          <div>
            <h3 className="font-display font-extrabold text-xl text-purple-950 capitalize">
              {sections.find(s => s.id === activeSection)?.label}
            </h3>
            <p className="text-[10px] text-purple-950/40 font-bold uppercase tracking-widest mt-1">
              Apex Financial Workspace Configuration
            </p>
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-purple-950 text-white rounded-xl font-bold text-[10px] uppercase tracking-wider hover:bg-purple-900 transition-all shadow-md shadow-purple-950/20 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Changes
          </button>
        </div>

        {/* Dynamic Content Sections */}
        <div className="space-y-8">
          
          {activeSection === 'account' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-950/50 px-1">Legal Full Name</label>
                  <input 
                    type="text" 
                    defaultValue="Andrew Forbist"
                    className="w-full px-4 py-3 bg-white/50 border border-purple-950/10 rounded-2xl text-xs font-bold text-purple-950 focus:outline-none focus:ring-1 focus:ring-purple-700/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-950/50 px-1">Enterprise Email</label>
                  <input 
                    type="email" 
                    defaultValue="andrew@apex-bank.com"
                    className="w-full px-4 py-3 bg-white/50 border border-purple-950/10 rounded-2xl text-xs font-bold text-purple-950 focus:outline-none focus:ring-1 focus:ring-purple-700/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-950/50 px-1">Job Designation</label>
                  <input 
                    type="text" 
                    defaultValue="Senior Administrator"
                    className="w-full px-4 py-3 bg-white/50 border border-purple-950/10 rounded-2xl text-xs font-bold text-purple-950 focus:outline-none focus:ring-1 focus:ring-purple-700/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-950/50 px-1">Department</label>
                  <select className="w-full px-4 py-3 bg-white/50 border border-purple-950/10 rounded-2xl text-xs font-bold text-purple-950 focus:outline-none focus:ring-1 focus:ring-purple-700/30 appearance-none">
                    <option>Sovereign Banking Ops</option>
                    <option>Treasury Management</option>
                    <option>Risk Assessment</option>
                    <option>Compliance Hub</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-purple-950/10">
                <h5 className="text-[11px] font-black uppercase tracking-widest text-purple-950 mb-4 flex items-center gap-2">
                  <Eye className="w-3.5 h-3.5 text-purple-600" />
                  Public Visibility
                </h5>
                <div className="flex items-center justify-between p-4 bg-white/20 rounded-2xl border border-white/40">
                  <div>
                    <p className="text-xs font-bold text-purple-950">Show Online Status</p>
                    <p className="text-[10px] text-purple-950/50 font-medium">Allow other administrators to see your active status in real-time</p>
                  </div>
                  <div className="w-10 h-5 bg-purple-950 rounded-full relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="p-5 bg-purple-950/5 rounded-2xl border border-purple-950/10 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-950 text-white flex items-center justify-center shadow-lg shadow-purple-950/20">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-purple-950">Two-Factor Authentication (2FA)</h5>
                    <p className="text-[10px] text-purple-950/50 font-medium">Protect your workspace with an extra layer of security</p>
                  </div>
                </div>
                <button className="w-full py-2.5 bg-white border border-purple-950/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-purple-950 hover:bg-purple-950 hover:text-white transition-all">
                  Enable Security Protocol
                </button>
              </div>

              <div className="space-y-4 pt-4 border-t border-purple-950/10">
                <h5 className="text-[11px] font-black uppercase tracking-widest text-purple-950 flex items-center gap-2">
                  <Key className="w-3.5 h-3.5 text-purple-600" />
                  Password Management
                </h5>
                <button className="text-[10px] font-bold text-purple-800 hover:underline px-1">Change Current Authentication Key</button>
              </div>

              <div className="space-y-4 pt-4 border-t border-purple-950/10">
                <h5 className="text-[11px] font-black uppercase tracking-widest text-purple-950 flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5 text-purple-600" />
                  Login Sessions
                </h5>
                <div className="space-y-2">
                  {[
                    { device: 'MacBook Pro 16"', location: 'San Francisco, CA', time: 'Active Now', current: true },
                    { device: 'iPhone 15 Pro', location: 'San Francisco, CA', time: '2 hours ago', current: false }
                  ].map((session, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white/20 rounded-xl border border-white/40">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-950/5 flex items-center justify-center text-purple-950">
                          {session.device.includes('iPhone') ? <Smartphone className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-purple-950">{session.device}</p>
                          <p className="text-[9px] text-purple-950/40 font-medium">{session.location} • {session.time}</p>
                        </div>
                      </div>
                      {!session.current && <button className="text-[9px] font-black text-rose-600 uppercase tracking-widest hover:underline">Revoke</button>}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection !== 'account' && activeSection !== 'security' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-12 text-center opacity-40">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-800 flex items-center justify-center mb-4 border border-purple-500/20">
                <Sliders className="w-8 h-8" />
              </div>
              <h4 className="text-[11px] font-black uppercase tracking-widest text-purple-950">Module Under Deployment</h4>
              <p className="text-[10px] font-medium text-purple-950/60 mt-1">Detailed {activeSection} controls are being mapped to the Apex interface.</p>
            </motion.div>
          )}

        </div>
      </div>

    </div>
  );
}
