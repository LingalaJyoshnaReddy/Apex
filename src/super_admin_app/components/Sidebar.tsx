import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Building2, 
  Wallet, 
  Coins, 
  CreditCard, 
  Activity, 
  FileCheck, 
  Shield,
  ShieldAlert, 
  TrendingUp, 
  PiggyBank, 
  BarChart3, 
  History, 
  Settings, 
  LogOut,
  HelpCircle,
  X,
  Inbox
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from './LanguageContext';

export type ActiveTab = 
  | 'overview'
  | 'customers'
  | 'employees'
  | 'branches'
  | 'accounts'
  | 'loans'
  | 'cards'
  | 'transactions'
  | 'kyc'
  | 'fraud'
  | 'wealth'
  | 'deposits'
  | 'reports'
  | 'audit'
  | 'settings'
  | 'support'
  | 'profile'
  | 'inbox'
  | 'ai-core';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  pendingKycCount: number;
  activeAlertsCount: number;
  openTicketsCount: number;
  unreadInboxCount?: number;
  onLogout: () => void;
  addAuditLog: (action: string, severity: 'Info' | 'Warning' | 'Critical') => void;
  isOpen?: boolean;
  onClose?: () => void;
}

interface MenuItem {
  id: ActiveTab;
  name: string;
  icon: any;
  badge?: number;
  badgeColor?: string;
  subItems?: { id: ActiveTab; name: string }[];
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  pendingKycCount,
  activeAlertsCount,
  openTicketsCount,
  unreadInboxCount = 0,
  onLogout,
  addAuditLog,
  isOpen,
  onClose
}: SidebarProps) {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isTerminating, setIsTerminating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowLogoutConfirm(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const { t } = useTranslation();

  const menuItems: MenuItem[] = [
    { id: 'overview', name: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'customers', name: 'Customer Management', icon: Users },
    { id: 'employees', name: 'Employee Management', icon: UserCheck },
    { id: 'branches', name: 'Branch Management', icon: Building2 },
    { id: 'accounts', name: 'Account Management', icon: Wallet },
    { id: 'loans', name: 'Loan Management', icon: Coins },
    { id: 'cards', name: 'Credit Card Management', icon: CreditCard },
    { id: 'transactions', name: 'Transaction Monitoring', icon: Activity },
    { 
      id: 'kyc', 
      name: 'KYC Verification', 
      icon: FileCheck,
      badge: pendingKycCount > 0 ? pendingKycCount : undefined 
    },
    { 
      id: 'fraud', 
      name: 'Fraud Detection Center', 
      icon: ShieldAlert,
      badge: activeAlertsCount > 0 ? activeAlertsCount : undefined 
    },
    { id: 'wealth', name: 'Investment & Wealth', icon: TrendingUp },
    { id: 'deposits', name: 'Fixed Deposits', icon: PiggyBank },
    { id: 'reports', name: 'Reports & Analytics', icon: BarChart3 },
    { id: 'audit', name: 'Audit Logs', icon: History },
    { 
      id: 'support', 
      name: 'Support & Tickets', 
      icon: HelpCircle,
      badge: openTicketsCount > 0 ? openTicketsCount : undefined 
    },
    {
      id: 'inbox',
      name: 'Inbox Feed',
      icon: Inbox,
      badge: unreadInboxCount > 0 ? unreadInboxCount : undefined 
    },
    { id: 'settings', name: 'System Settings', icon: Settings },
  ];

  const renderMenuItem = (item: MenuItem) => {
    const isActive = activeTab === item.id;
    const IconComponent = item.icon;

    return (
      <button
        key={item.id}
        id={`sidebar-item-${item.id}`}
        onClick={() => {
          setActiveTab(item.id);
          onClose?.();
        }}
        className={`w-full flex items-center gap-3 px-3 py-[10px] rounded-[10px] transition-all duration-200 group cursor-pointer h-[42px] mb-1 ${
          isActive
            ? 'active bg-[#2563EB] text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        {IconComponent && (
          <IconComponent 
            size={18} 
            className={`flex-shrink-0 ${
              isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'
            }`} 
          />
        )}
        <span className={`text-[13px] font-medium flex-1 text-left whitespace-nowrap overflow-hidden text-ellipsis ${
          isActive ? 'text-white' : 'text-gray-700'
        }`}>
          {t(item.id, item.name)}
        </span>
        {item.badge !== undefined && (
          <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-red-50 text-red-600'}`}>
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <div 
      id="apex-sidebar"
      className={`h-screen flex flex-col bg-white shadow-xl w-[240px] flex-shrink-0 transition-transform duration-300 z-50 border-r border-gray-100 fixed lg:static
        ${isOpen 
          ? 'translate-x-0' 
          : '-translate-x-full lg:translate-x-0'
        }
      `}
    >
      {/* Top Brand Logo */}
      <div className="flex items-center justify-between p-6 h-[80px]">
        <div className="flex items-center gap-2">
            <span className="text-[20px] font-black tracking-tight text-[#152361] uppercase">
              apex bank
            </span>
        </div>
        {isOpen && (
          <button 
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Menu Options Scrollable Item Area */}
      <div className="flex-1 overflow-y-auto px-4 py-2 scrollbar-thin scrollbar-thumb-gray-200">
        {menuItems.map(item => renderMenuItem(item))}
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-[10px] transition-all duration-200 cursor-pointer h-[42px] mb-4"
        >
          <LogOut size={18} />
          <span className="text-[14px] font-medium">{t('logout_secure', 'Logout')}</span>
        </button>

        <div className="px-3">
          <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">
            <span>Secure Link</span>
            <span>APEX-PORT-18</span>
          </div>
          <div className="text-[10px] text-gray-400 font-medium">
            v 2026 APEX BANKING GROUP
          </div>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isTerminating && setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {!isTerminating && !showSuccess ? (
                <div className="p-6">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4">
                    <LogOut size={24} className="text-red-600" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Logout Secure Session</h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Are you sure you want to end your session?
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setShowLogoutConfirm(false)}
                      className="py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => {
                        setIsTerminating(true);
                        addAuditLog(`Secure Logout: User Session Terminated`, 'Info');
                        
                        setTimeout(() => {
                           setIsTerminating(false);
                           setShowSuccess(true);
                           setTimeout(() => {
                             onLogout();
                           }, 1000);
                        }, 1500);
                      }}
                      className="py-2.5 px-4 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : isTerminating ? (
                <div className="p-10 flex flex-col items-center">
                  <div className="w-10 h-10 border-4 border-gray-100 border-t-red-600 rounded-full animate-spin mb-4" />
                  <h3 className="text-md font-bold text-gray-900">Closing Session...</h3>
                </div>
              ) : (
                <div className="p-10 flex flex-col items-center">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
                    <Shield size={24} className="text-green-600" />
                  </div>
                  <h3 className="text-md font-bold text-green-600">Logged out successfully</h3>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
