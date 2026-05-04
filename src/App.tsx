/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import {
  Calendar,
  BarChart3,
  ShieldCheck,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  Plus,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Package,
  History,
  LayoutDashboard,
  Search,
  Bell,
  CreditCard,
  Download,
  Upload,
  User,
  Shield,
  LifeBuoy,
  RefreshCw,
  Lock,
  ArrowUpRight,
  Sun,
  Moon,
  Users,
  CheckSquare,
  MessageSquare
, X, Trash2} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, Legend } from 'recharts';

// --- Types ---

type View = 'dashboard' | 'packages' | 'buy' | 'claims' | 'onboarding' | 'kyc' | 'archive' | 'analytics' | 'settings' | 'help' | 'employees' | 'billing' | 'documents' | 'approvals' | 'messages' | 'calendar';

interface Policy {
 id: string;
 name: string;
 type: string;
 premium: number;
 status: 'active' | 'pending' | 'expired';
 expiryDate: string;
}

interface Claim {
 id: string;
 policyName: string;
 dateFiled: string;
 amount: number;
 status: 'submitted' | 'processing' | 'approved' | 'rejected';
}

interface InsurancePackage {
 id: string;
 title: string;
 description: string;
 premium: string;
 features: string[];
 category: string;
}

// --- Mock Data ---

const MOCK_POLICIES: Policy[] = [
 { id: 'POL-8829-X', name: 'LASG Education Shield', type: 'Education', premium: 15000, status: 'active', expiryDate: '2026-12-31' },
 { id: 'POL-1042-Y', name: 'Standard Health Plus', type: 'Health', premium: 25000, status: 'pending', expiryDate: '2026-06-15' },
];

const MOCK_CLAIMS: Claim[] = [
 { id: 'CLM-001', policyName: 'LASG Education Shield', dateFiled: '2024-04-10', amount: 50000, status: 'approved' },
 { id: 'CLM-002', policyName: 'Standard Health Plus', dateFiled: '2024-05-01', amount: 12000, status: 'processing' },
];

const STAKEHOLDER_LOGS = [
 { id: 1, event: 'Policy Sync', destiny: 'Underwriter API', time: '2 mins ago', status: 'Success' },
 { id: 2, event: 'KYC Document Push', destiny: 'NIA Database', time: '15 mins ago', status: 'Success' },
 { id: 3, event: 'Payment Reconciliation', destiny: 'LASG Ledger', time: '1 hour ago', status: 'Success' },
];

const PACKAGES: InsurancePackage[] = [
 { 
 id: 'p1', 
 title: 'LASG SSPP Basic', 
 description: 'Essential coverage for public sector schools and institutions.', 
 premium: '₦10,000 /yr',
 category: 'Education',
 features: ['Infrastructure protection', 'Accident coverage', 'Minimal documentation']
 },
 { 
 id: 'p2', 
 title: 'LASG SSPP Premium', 
 description: 'Comprehensive protection with liability and equipment coverage.', 
 premium: '₦25,000 /yr',
 category: 'Education',
 features: ['All Basic features', 'Theft protection', 'Natural disaster coverage', 'Fast-track claims']
 },
 { 
 id: 'p3', 
 title: 'Afrighlobal Executive', 
 description: 'Tailored high-limit protection for administrative blocks and staff.', 
 premium: '₦50,000 /yr',
 category: 'Institutional',
 features: ['Life insurance integration', 'International standards compliance', '24/7 priority support']
 },
];

const CHART_DATA = [
 { name: 'Jan', value: 4000, claims: 2400 },
 { name: 'Feb', value: 3000, claims: 1398 },
 { name: 'Mar', value: 2000, claims: 9800 },
 { name: 'Apr', value: 2780, claims: 3908 },
 { name: 'May', value: 1890, claims: 4800 },
 { name: 'Jun', value: 2390, claims: 3800 },
];

const PIE_DATA = [
 { name: 'Education', value: 45 },
 { name: 'Health', value: 30 },
 { name: 'Infrastructure', value: 25 },
];

const COLORS = ['#14b8a6', '#486581', '#9fb3c8'];

// --- Components ---

const Sidebar = ({ activeView, setView }: { activeView: View; setView: (v: View) => void }) => {
  const { isDark, toggleDark } = useDarkMode();
  
  const menuGroups = [
    {
      title: 'Overview',
      items: [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Control Center' },
        { id: 'analytics', icon: BarChart3, label: 'Analytics Insights' },
        { id: 'messages', icon: MessageSquare, label: 'Inbox & Alerts' },
        { id: 'calendar', icon: Calendar, label: 'Calendar & Events' },
      ]
    },
    {
      title: 'Coverage & Policies',
      items: [
        { id: 'packages', icon: Package, label: 'Insurance Plans' },
        { id: 'claims', icon: History, label: 'Claims Engine' },
        { id: 'archive', icon: ShieldCheck, label: 'Policy Archive' },
      ]
    },
    {
      title: 'Organization',
      items: [
        { id: 'kyc', icon: User, label: 'Institutional Profile' },
        { id: 'employees', icon: Users, label: 'Staff Management' },
        { id: 'billing', icon: CreditCard, label: 'Billing & Invoices' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { id: 'settings', icon: Settings, label: 'Settings' },
        { id: 'help', icon: LifeBuoy, label: 'Help & Support' },
      ]
    }
  ];

  return (
    <div className="w-[280px] bg-white dark:bg-slate-950 flex flex-col h-screen fixed left-0 top-0 z-50 border-r border-brand-100 dark:border-slate-800 transition-colors duration-300">
      <div className="p-8 pb-6 flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar">
        {/* Brand Area */}
        <div className="flex items-center gap-4 mb-2 shrink-0 px-1 py-1 group cursor-pointer">

          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-brand-900 dark:bg-white text-white dark:text-brand-900 shadow-md group-hover:shadow-xl transition-all duration-300 overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-transparent"></div>
            <ShieldCheck className="w-6 h-6 relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-2xl tracking-tight text-brand-900 dark:text-white leading-[1.1]">
              AfriCover<span className="text-indigo-500 group-hover:text-indigo-400 transition-colors">.</span>
            </span>
            <span className="text-[9px] font-bold text-brand-400 dark:text-slate-500 tracking-[0.25em] mt-1 uppercase">
              Corporate Base
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-8 flex-1">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <p className="px-1 text-[10px] font-bold uppercase tracking-widest text-brand-400 dark:text-slate-500">{group.title}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setView(item.id as View)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                        isActive 
                          ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                          : 'text-brand-500 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-900 hover:text-brand-900 dark:hover:text-white font-medium'
                      }`}
                    >
                      {isActive && <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-indigo-500 opacity-20 dark:opacity-0 mix-blend-overlay"></div>}
                      <item.icon className={`w-5 h-5 relative z-10 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-brand-400 dark:text-slate-500 group-hover:text-indigo-500'}`} />
                      <span className={`text-sm tracking-wide relative z-10 ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Promotional / Info Card */}


        {/* User Card & Settings */}
        <div className="pt-4 border-t border-brand-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 mb-4 px-1">
             <div className="relative shrink-0">
               <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-slate-800 flex items-center justify-center border border-brand-200 dark:border-slate-700">
                  <User className="w-5 h-5 text-brand-600 dark:text-slate-400" />
               </div>
               <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-white dark:border-slate-950"></div>
             </div>
             <div className="flex flex-col text-left overflow-hidden">
                <span className="text-sm font-bold text-brand-900 dark:text-white truncate">Lagos City School</span>
                <span className="text-[10px] uppercase tracking-wider text-brand-500 dark:text-slate-500 font-medium truncate">Institutional</span>
             </div>
          </div>
          <div className="flex items-center justify-between mt-2 px-1">
             <button 
               onClick={toggleDark}
               className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-brand-500 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-800 hover:text-brand-900 dark:hover:text-white transition-colors text-xs font-bold uppercase tracking-wider"
             >
               {isDark ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-indigo-500" />}
               {isDark ? 'Light' : 'Dark'}
             </button>
             <button className="p-2 rounded-xl text-brand-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-500 transition-colors">
               <LogOut className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};


const RENEWAL_DATA = [
  { month: 'Jan', renewals: 12, newPolicies: 5, claims: 3 },
  { month: 'Feb', renewals: 15, newPolicies: 8, claims: 2 },
  { month: 'Mar', renewals: 18, newPolicies: 12, claims: 5 },
  { month: 'Apr', renewals: 14, newPolicies: 9, claims: 4 },
  { month: 'May', renewals: 25, newPolicies: 15, claims: 2 },
  { month: 'Jun', renewals: 22, newPolicies: 11, claims: 6 },
  { month: 'Jul', renewals: 30, newPolicies: 18, claims: 7 }
];

const REVENUE_DATA = [
  { name: 'Jan', revenue: 4500000 },
  { name: 'Feb', revenue: 5200000 },
  { name: 'Mar', revenue: 6800000 },
  { name: 'Apr', revenue: 5900000 },
  { name: 'May', revenue: 8400000 },
  { name: 'Jun', revenue: 7600000 },
  { name: 'Jul', revenue: 10200000 }
];

const AnalyticsInsights = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-brand-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-brand-500 dark:text-slate-400 font-bold text-sm mb-4">Total YTD Premium</h3>
          <p className="text-4xl font-display font-black text-brand-900 dark:text-white">₦48.6M</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">+24.5%</span>
            <span className="text-xs text-brand-400 dark:text-slate-500">vs last year</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-brand-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-brand-500 dark:text-slate-400 font-bold text-sm mb-4">Claims Ratio</h3>
          <p className="text-4xl font-display font-black text-brand-900 dark:text-white">18.2%</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">-3.1%</span>
            <span className="text-xs text-brand-400 dark:text-slate-500">vs last year</span>
          </div>
        </div>
        <div className="bg-indigo-600 rounded-3xl p-6 shadow-lg shadow-indigo-600/30 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-indigo-100 font-bold text-sm mb-4">Upcoming Renewals (30d)</h3>
            <p className="text-4xl font-display font-black">24</p>
            <div className="mt-4">
              <button className="bg-white text-indigo-600 text-xs font-bold px-4 py-2 rounded-xl shadow-sm hover:scale-105 transition-transform">View Register</button>
            </div>
          </div>
          <Calendar className="absolute -bottom-4 -right-4 w-32 h-32 text-indigo-500/30 rotate-12 pointer-events-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-brand-900 dark:text-white mb-6">Renewals vs New Policies</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RENEWAL_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-brand-100 dark:text-slate-800 opacity-50" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid rgba(148,163,184,0.1)', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                  cursor={{ fill: 'rgba(99,102,241,0.05)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px', fontWeight: 500 }} />
                <Bar dataKey="renewals" name="Renewals" stackId="a" fill="#4f46e5" radius={[0, 0, 4, 4]} />
                <Bar dataKey="newPolicies" name="New Policies" stackId="a" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-brand-900 dark:text-white mb-6">Revenue Growth</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-brand-100 dark:text-slate-800 opacity-50" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₦${val / 1000000}M`} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}} />
                <Tooltip 
                  formatter={(value) => [`₦${value.toLocaleString()}`, 'Revenue']}
                  contentStyle={{ borderRadius: '16px', border: '1px solid rgba(148,163,184,0.1)', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


const Header = ({ title }: { title: string }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Premium Payment Due', desc: 'Your Q2 premium of ₦1,250,000 for Fleet Insurance is due in 5 days.', time: '2h ago', read: false, type: 'warning' },
    { id: 2, title: 'Policy Approved', desc: 'New Cyber Liability policy #POL-NEW-8842 has been activated.', time: '5h ago', read: false, type: 'success' },
    { id: 3, title: 'Claim Update', desc: 'Status updated for Property Damage claim (CLM-2024-089A) to Processing.', time: '1d ago', read: true, type: 'info' }
  ]);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-brand-100 dark:border-slate-800 flex items-center justify-between px-10 sticky top-0 z-40">
      <div>
        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em] mb-1">Institutional Portal</p>
        <h1 className="text-3xl font-display font-bold text-brand-900 dark:text-white tracking-tight">{title}</h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 bg-brand-50 dark:bg-slate-800 rounded-2xl p-1.5 border border-brand-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center shadow-sm border border-brand-100 dark:border-slate-800">
            <User className="w-5 h-5 text-brand-700 dark:text-slate-300" />
          </div>
          <div className="pr-4">
            <p className="text-xs font-bold text-brand-900 dark:text-white leading-none">Lagos City School</p>
            <p className="text-[10px] text-brand-400 dark:text-slate-500 font-medium mt-1 uppercase tracking-wider">ID: #4059-S</p>
          </div>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-3 rounded-xl hover:bg-brand-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-brand-100 dark:hover:border-slate-800 relative group"
          >
            <Bell className="w-5 h-5 text-brand-600 dark:text-slate-300 group-hover:rotate-12 transition-transform" />
            {unreadCount > 0 && (
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900 transition-transform"></span>
            )}
          </button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-brand-100 dark:border-slate-800 overflow-hidden z-50 origin-top-right"
              >
                <div className="p-4 border-b border-brand-100 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-bold text-brand-900 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))}
                      className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-wider"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-brand-500 dark:text-slate-400">
                      No new notifications
                    </div>
                  ) : notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`p-4 border-b border-brand-50 dark:border-slate-800 flex gap-3 hover:bg-brand-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer ${!notif.read ? 'bg-indigo-50/50 dark:bg-indigo-900/10' : ''}`}
                      onClick={() => {
                        setNotifications(notifications.map(n => n.id === notif.id ? {...n, read: true} : n));
                      }}
                    >
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${notif.type === 'warning' ? 'bg-amber-500' : notif.type === 'success' ? 'bg-emerald-500' : 'bg-indigo-500'}`}></div>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className={`text-sm font-bold text-brand-900 dark:text-white ${!notif.read ? '' : 'opacity-80'}`}>{notif.title}</h4>
                          <span className="text-[10px] text-brand-400 dark:text-slate-500 shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-xs text-brand-600 dark:text-slate-400 leading-relaxed">{notif.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

const Dashboard = ({ onBuy }: { onBuy: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6"
  >
    {/* Top Stats Row */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {/* Primary Stat Card with Graphic */}
      <div className="bg-indigo-50 dark:bg-indigo-500/10 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
        <div className="relative z-10">
          <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-indigo-600/30">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <p className="text-3xl font-display font-bold text-brand-900 dark:text-white">146 <span className="text-xs font-bold text-indigo-600 bg-white dark:bg-slate-900 px-2 py-1 rounded-full uppercase tracking-wider ml-2 shadow-sm">+12%</span></p>
          <p className="text-brand-500 dark:text-slate-400 text-sm font-medium mt-1">Total Active Policies</p>
        </div>
        <Shield className="absolute -bottom-10 -right-10 w-48 h-48 text-indigo-600/[0.05] dark:text-white/[0.05] rotate-12" />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-brand-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 bg-brand-50 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <History className="w-5 h-5 text-brand-600 dark:text-slate-400" />
          </div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">Resolved</span>
        </div>
        <div>
          <p className="text-3xl font-display font-bold text-brand-900 dark:text-white">42</p>
          <p className="text-brand-500 dark:text-slate-400 text-sm font-medium mt-1">Claims Processed</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-brand-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 bg-brand-50 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-brand-600 dark:text-slate-400" />
          </div>
          <span className="text-xs font-bold text-brand-500 dark:text-slate-400 bg-brand-50 dark:bg-slate-800 px-2 py-1 rounded-full">Pending</span>
        </div>
        <div>
          <p className="text-3xl font-display font-bold text-brand-900 dark:text-white">12</p>
          <p className="text-brand-500 dark:text-slate-400 text-sm font-medium mt-1">Invoices Due</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-brand-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <p className="text-brand-500 dark:text-slate-400 font-bold text-sm">Health Index</p>
          <span className="p-1 hover:bg-brand-50 dark:hover:bg-slate-800 rounded text-brand-400 cursor-pointer">...</span>
        </div>
        <div className="flex-1 mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-brand-600 dark:text-slate-300">Property Risk</span>
            <span className="text-xs font-bold text-brand-900 dark:text-white">Low</span>
          </div>
          <div className="w-full bg-brand-100 dark:bg-slate-800 h-2 rounded-full mb-4 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '20%' }}></div>
          </div>
          
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-brand-600 dark:text-slate-300">Liability Risk</span>
            <span className="text-xs font-bold text-brand-900 dark:text-white">Med</span>
          </div>
          <div className="w-full bg-brand-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>
      </div>
    </div>

    {/* Middle Section */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chart Section */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-brand-900 dark:text-white">Coverage Distribution</h3>
          <select className="bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-slate-300 text-xs font-bold px-3 py-1.5 rounded-lg border-none outline-none cursor-pointer">
            <option>Last 6 Months</option>
            <option>This Year</option>
          </select>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-brand-100 dark:text-slate-800" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 500}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 500}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', padding: '12px', backgroundColor: 'var(--color-bg-dropdown, white)' }}
                cursor={{ fill: 'rgba(99,102,241,0.05)' }}
              />
              <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="claims" fill="#c7d2fe" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommended Upgrades / Categories */}
      <div className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-brand-900 dark:text-white">Active Categories</h3>
          <button className="text-indigo-600 text-xs font-bold hover:underline">View All</button>
        </div>
        <div className="space-y-4 flex-1">
          {[
            { icon: FileText, label: 'Properties', count: 12, bg: 'bg-emerald-50 dark:bg-emerald-500/10', text: 'text-emerald-600' },
            { icon: Users, label: 'Employees', count: 45, bg: 'bg-indigo-50 dark:bg-indigo-500/10', text: 'text-indigo-600' },
            { icon: ShieldCheck, label: 'Liabilities', count: 3, bg: 'bg-amber-50 dark:bg-amber-500/10', text: 'text-amber-600' },
            { icon: Package, label: 'Fleet', count: 8, bg: 'bg-sky-50 dark:bg-sky-500/10', text: 'text-sky-600' },
          ].map((cat, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-2xl border border-brand-50 dark:border-slate-800 hover:border-brand-200 dark:hover:border-slate-700 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${cat.bg} flex items-center justify-center`}>
                  <cat.icon className={`w-5 h-5 ${cat.text}`} />
                </div>
                <span className="font-bold text-sm text-brand-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{cat.label}</span>
              </div>
              <span className="text-brand-500 dark:text-slate-400 font-medium text-sm">{cat.count} Active</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom Table Section */}
    <div className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white">Recent Proposals & Claims</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-brand-900 dark:bg-white text-white dark:text-brand-900 text-[10px] font-bold rounded-lg cursor-pointer">All</span>
              <span className="px-3 py-1 bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer hover:bg-brand-100 dark:hover:bg-slate-700 transition-colors">Claims</span>
              <span className="px-3 py-1 bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer hover:bg-brand-100 dark:hover:bg-slate-700 transition-colors">Renewals</span>
            </div>
          </div>
          <button className="text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center gap-1 hover:underline">
            View Register
          </button>
        </div>
        
        <div className="w-full overflow-x-auto custom-scrollbar pb-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-100 dark:border-slate-800">
                <th className="py-3 px-4 text-xs font-bold text-brand-400 dark:text-slate-500 uppercase tracking-wider">Reference</th>
                <th className="py-3 px-4 text-xs font-bold text-brand-400 dark:text-slate-500 uppercase tracking-wider">Type</th>
                <th className="py-3 px-4 text-xs font-bold text-brand-400 dark:text-slate-500 uppercase tracking-wider">Date</th>
                <th className="py-3 px-4 text-xs font-bold text-brand-400 dark:text-slate-500 uppercase tracking-wider">Value</th>
                <th className="py-3 px-4 text-xs font-bold text-brand-400 dark:text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { ref: 'CLM-2024-089A', type: 'Property Damage', date: '24 Apr 2024', val: '₦1,250,000', status: 'Processing', sType: 'warn' },
                { ref: 'POL-REN-9921', type: 'Staff Health Renewal', date: '22 Apr 2024', val: '₦4,800,000', status: 'Completed', sType: 'success' },
                { ref: 'CLM-2024-088B', type: 'Fleet Incident', date: '18 Apr 2024', val: '₦450,000', status: 'Under Review', sType: 'neutral' },
                { ref: 'POL-NEW-8842', type: 'Cyber Liability', date: '15 Apr 2024', val: '₦850,000', status: 'Awaiting Sign', sType: 'primary' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-brand-50 dark:border-slate-800/50 hover:bg-brand-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                  <td className="py-4 px-4 text-sm font-bold text-brand-900 dark:text-white group-hover:text-indigo-600 transition-colors">{row.ref}</td>
                  <td className="py-4 px-4 text-sm font-medium text-brand-600 dark:text-slate-300">{row.type}</td>
                  <td className="py-4 px-4 text-sm text-brand-500 dark:text-slate-400">{row.date}</td>
                  <td className="py-4 px-4 text-sm font-bold text-brand-900 dark:text-white">{row.val}</td>
                  <td className="py-4 px-4">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                      row.sType === 'warn' ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' :
                      row.sType === 'success' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' :
                      row.sType === 'primary' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' :
                      'bg-brand-100 text-brand-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  </motion.div>
);

const PackageCard = ({ pkg, onSelect }: { pkg: InsurancePackage, onSelect: () => void }) => (
 <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-brand-100 dark:border-slate-800 p-8 flex flex-col h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
 <div className="flex justify-between items-start mb-8">
 <div className="w-14 h-14 bg-brand-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center group-hover:bg-brand-900 transition-colors">
 <Package className="w-7 h-7 text-brand-600 dark:text-slate-300 group-hover:text-white transition-colors" />
 </div>
 <span className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 text-[10px] font-bold rounded-full uppercase tracking-[0.15em] border border-indigo-100">
 {pkg.category}
 </span>
 </div>
 <h3 className="text-2xl font-display font-bold text-brand-900 dark:text-white mb-3">{pkg.title}</h3>
 <p className="text-brand-500 dark:text-slate-400 text-sm mb-8 leading-relaxed flex-1">{pkg.description}</p>
 
 <div className="space-y-4 mb-10">
 {pkg.features.map((feature, i) => (
 <div key={i} className="flex items-center gap-3 text-sm font-medium text-brand-600 dark:text-slate-300">
 <div className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
 <CheckCircle2 className="w-3 h-3 text-indigo-500" />
 </div>
 <span>{feature}</span>
 </div>
 ))}
 </div>

 <div className="pt-8 border-t border-brand-50 dark:border-slate-700 flex items-end justify-between">
 <div>
 <p className="text-[10px] text-brand-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-1">Standard Premium</p>
 <p className="text-2xl font-display font-bold text-brand-900 dark:text-white">{pkg.premium}</p>
 </div>
 <button 
 onClick={onSelect}
 className="w-14 h-14 bg-brand-900 text-white rounded-2xl hover:bg-indigo-500 transition-all shadow-xl shadow-brand-900/10 flex items-center justify-center transform active:scale-90"
 >
 <Plus className="w-7 h-7" />
 </button>
 </div>
 </div>
);

const KYCForm = ({ onComplete }: { onComplete: () => void }) => {
 const [step, setStep] = useState(1);
 const [loading, setLoading] = useState(false);

 const handleNext = () => {
 if (step < 3) {
 setLoading(true);
 setTimeout(() => {
 setStep(step + 1);
 setLoading(false);
 }, 1000);
 } else {
 onComplete();
 }
 };

 return (
 <div className="max-w-3xl mx-auto space-y-10">
 <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-brand-100 dark:border-slate-800 shadow-sm flex justify-between items-center relative overflow-hidden">
 {[1, 2, 3].map((s) => (
 <div key={s} className="flex items-center gap-4 relative z-10">
 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg transition-all duration-500 ${
 step === s ? 'bg-brand-900 text-white shadow-2xl shadow-brand-900/30 scale-110' : 
 step > s ? 'bg-indigo-500 text-white' : 'bg-brand-100 text-brand-400 dark:text-slate-500'
 }`}>
 {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
 </div>
 <div className="hidden sm:block">
 <p className={`text-[10px] font-bold uppercase tracking-widest ${step === s ? 'text-brand-900 dark:text-white' : 'text-brand-300'}`}>
 Step 0{s}
 </p>
 <p className={`text-sm font-bold ${step === s ? 'text-brand-900 dark:text-white' : 'text-brand-400 dark:text-slate-500'}`}>
 {s === 1 ? 'Verification' : s === 2 ? 'Documents' : 'Review'}
 </p>
 </div>
 </div>
 ))}
 <div className="absolute top-1/2 left-0 w-full h-[2px] bg-brand-50 dark:bg-slate-800 -translate-y-1/2"></div>
 </div>

 <AnimatePresence mode="wait">
 <motion.div
 key={step}
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -20 }}
 className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-brand-100 dark:border-slate-800 shadow-xl relative"
 >
 {step === 1 && (
 <div className="space-y-8">
 <div className="flex items-center gap-4">
 <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center">
 <ShieldCheck className="w-6 h-6 text-indigo-600" />
 </div>
 <div>
 <h2 className="text-2xl font-bold text-brand-900 dark:text-white">Institutional Identity</h2>
 <p className="text-brand-400 dark:text-slate-500 text-sm">Verified data from LASG Education Registry</p>
 </div>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 <div className="space-y-2">
 <label className="text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-widest ml-1">Entity Name</label>
 <div className="p-4 bg-brand-50 dark:bg-slate-800 rounded-2xl border border-brand-100 dark:border-slate-800 font-bold text-brand-900 dark:text-white">Lagos City School</div>
 </div>
 <div className="space-y-2">
 <label className="text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-widest ml-1">RC Number</label>
 <div className="p-4 bg-brand-50 dark:bg-slate-800 rounded-2xl border border-brand-100 dark:border-slate-800 font-mono text-brand-900 dark:text-white">LASG/EDU/2021/045</div>
 </div>
 <div className="space-y-2 md:col-span-2">
 <label className="text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-widest ml-1">Primary Operation Address</label>
 <div className="p-4 bg-brand-50 dark:bg-slate-800 rounded-2xl border border-brand-100 dark:border-slate-800 font-bold text-brand-900 dark:text-white leading-relaxed uppercase text-sm">12, Education Way, Ikeja, Lagos State, Nigeria</div>
 </div>
 </div>
 <div className="p-6 bg-brand-900 rounded-[2rem] flex items-center gap-5 text-white">
 <div className="p-3 bg-white dark:bg-slate-900/10 rounded-xl">
 <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin-slow" />
 </div>
 <p className="text-sm font-medium leading-relaxed">
 <strong>Network Active:</strong> Stakeholder connectivity is established. Data is being synchronized with the NIA central database.
 </p>
 </div>
 </div>
 )}

 {step === 2 && (
 <div className="space-y-8">
 <div className="flex items-center gap-4">
 <div className="w-12 h-12 bg-brand-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
 <Upload className="w-6 h-6 text-brand-600 dark:text-slate-300" />
 </div>
 <div>
 <h2 className="text-2xl font-bold text-brand-900 dark:text-white">Documentation Forge</h2>
 <p className="text-brand-400 dark:text-slate-500 text-sm">Please finalize the required certifications.</p>
 </div>
 </div>
 <div className="grid grid-cols-1 gap-4">
 {['Institutional Operating License', 'Admin Bio-Data Certificate'].map((doc, i) => (
 <div key={i} className="group p-8 border-2 border-dashed border-brand-100 dark:border-slate-800 rounded-[2rem] hover:border-indigo-500 hover:bg-indigo-50 dark:bg-indigo-500/10/10 transition-all cursor-pointer flex items-center justify-between">
 <div className="flex items-center gap-5">
 <div className="w-16 h-16 bg-brand-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-colors">
 <FileText className="w-8 h-8" />
 </div>
 <div>
 <p className="font-bold text-lg text-brand-900 dark:text-white">{doc}</p>
 <p className="text-xs text-brand-400 dark:text-slate-500 uppercase font-bold tracking-widest mt-1">Pending Sync Approval</p>
 </div>
 </div>
 <button className="px-6 py-2 bg-brand-50 dark:bg-slate-800 border border-brand-100 dark:border-slate-800 rounded-xl text-xs font-bold text-brand-600 dark:text-slate-300 group-hover:bg-brand-900 group-hover:text-white group-hover:border-brand-900 transition-all">Upload File</button>
 </div>
 ))}
 </div>
 </div>
 )}

 {step === 3 && (
 <div className="space-y-8">
 <div className="flex items-center gap-4">
 <div className="w-12 h-12 bg-amber-50 dark:bg-amber-500/10 rounded-2xl flex items-center justify-center">
 <CreditCard className="w-6 h-6 text-amber-600" />
 </div>
 <div>
 <h2 className="text-2xl font-bold text-brand-900 dark:text-white">Billing Consolidation</h2>
 <p className="text-brand-400 dark:text-slate-500 text-sm">Secure premium payment and document issuance.</p>
 </div>
 </div>
 <div className="bg-brand-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
 <div className="relative z-10 space-y-6">
 <div className="flex justify-between items-center pb-6 border-b border-white/10">
 <span className="text-sm font-bold opacity-60 uppercase tracking-widest">Selected Coverage</span>
 <span className="font-bold">LASG SSPP Premium</span>
 </div>
 <div className="space-y-3">
 <div className="flex justify-between items-center">
 <span className="text-brand-300">Basic Infrastructure</span>
 <span className="font-bold">₦20,000.00</span>
 </div>
 <div className="flex justify-between items-center">
 <span className="text-brand-300">Liability Extension</span>
 <span className="font-bold">₦5,000.00</span>
 </div>
 <div className="flex justify-between items-center text-indigo-400">
 <span>Institutional Discount</span>
 <span className="font-bold">-₦0.00</span>
 </div>
 </div>
 <div className="pt-8 border-t border-white/20 flex justify-between items-center text-3xl font-display font-bold">
 <span>Grand Total</span>
 <span className="text-indigo-400">₦25,000.00</span>
 </div>
 </div>
 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 blur-[80px] opacity-20"></div>
 </div>
 <div className="flex items-center gap-4 p-6 bg-brand-50 dark:bg-slate-800 rounded-2xl">
 <div className="p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm">
 <Lock className="w-5 h-5 text-indigo-600" />
 </div>
 <p className="text-xs font-medium text-brand-500 dark:text-slate-400 leading-relaxed">
 Deployment is encrypted and handled via <strong>LASG Financial Gateway</strong>. Your coverage becomes active immediately upon successful reconciliation.
 </p>
 </div>
 </div>
 )}

 <div className="mt-10 flex justify-end gap-4">
 {step > 1 && (
 <button 
 onClick={() => setStep(step - 1)}
 className="px-8 py-4 rounded-2xl border border-brand-100 dark:border-slate-800 font-bold text-brand-600 dark:text-slate-300 hover:bg-brand-50 dark:bg-slate-800 transition-all"
 disabled={loading}
 >
 Go Back
 </button>
 )}
 <button 
 onClick={handleNext}
 className="bg-brand-900 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-500 hover:shadow-[0_20px_50px_rgba(20,184,166,0.2)] transition-all min-w-[200px] justify-center transform active:scale-95"
 disabled={loading}
 >
 {loading ? (
 <RefreshCw className="w-5 h-5 animate-spin" />
 ) : (
 <>
 {step === 3 ? 'Finalize & Pay' : 'Next Stage'}
 <ArrowRight className="w-5 h-5" />
 </>
 )}
 </button>
 </div>
 </motion.div>
 </AnimatePresence>
 </div>
 );
};

const PolicyHistory = () => (
 <motion.div 
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="space-y-8"
 >
 <div className="bg-brand-900 p-10 rounded-[2.5rem] text-white flex justify-between items-center">
 <div>
 <h2 className="text-3xl font-display font-bold">Policy Archive</h2>
 <p className="text-brand-300 mt-2 font-medium">Historical coverage records and certification status.</p>
 </div>
 <div className="flex gap-4">
 <button className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-900/10 border border-white/10 rounded-xl font-bold text-sm hover:bg-white dark:bg-slate-900/20 transition-all">
 <Download className="w-4 h-4" />
 Export Report
 </button>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {MOCK_POLICIES.map((policy) => (
 <div key={policy.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-brand-100 dark:border-slate-800 shadow-sm group hover:shadow-2xl transition-shadow relative overflow-hidden">
 <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 -translate-y-12 translate-x-12 rounded-full group-hover:scale-150 transition-transform"></div>
 <div className="flex justify-between items-start mb-10">
 <div className="w-12 h-12 bg-brand-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
 <ShieldCheck className="w-6 h-6 text-brand-600 dark:text-slate-300 group-hover:text-white" />
 </div>
 <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
 policy.status === 'active' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 border border-indigo-100' : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 border border-amber-100'
 }`}>
 {policy.status}
 </span>
 </div>
 <p className="text-[10px] font-bold text-brand-300 uppercase tracking-widest mb-1">{policy.id}</p>
 <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-6">{policy.name}</h3>
 <div className="grid grid-cols-2 gap-4 pt-6 border-t border-brand-50 dark:border-slate-700 mt-auto">
 <div>
 <p className="text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-widest mb-1">Expiry</p>
 <p className="text-sm font-bold text-brand-900 dark:text-white italic">{policy.expiryDate}</p>
 </div>
 <div className="text-right">
 <p className="text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-widest mb-1">Premium</p>
 <p className="text-sm font-bold text-brand-900 dark:text-white font-mono tracking-tighter">₦{policy.premium.toLocaleString()}</p>
 </div>
 </div>
 </div>
 ))}
 </div>
 </motion.div>
);

const ClaimsPortal = () => {
 const [showForm, setShowForm] = useState(false);

 return (
 <motion.div 
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="space-y-10"
 >
 <div className="flex items-end justify-between bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-brand-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
 <div className="relative z-10">
 <h2 className="text-4xl font-display font-bold text-brand-900 dark:text-white tracking-tight">Claims Intelligence</h2>
 <p className="text-brand-500 dark:text-slate-400 mt-2 text-lg font-medium">Automatic review & real-time stakeholder updates.</p>
 </div>
 <button 
 onClick={() => setShowForm(true)}
 className="relative z-10 bg-brand-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-500 shadow-2xl shadow-brand-900/20 hover:shadow-indigo-500/30 transition-all hover:-translate-y-1"
 >
 <LifeBuoy className="w-5 h-5" />
 Lodge New Incident
 </button>
 <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
 <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-brand-900">
 <path d="M44.7,-76.4C58.1,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,89.3,-16.3,88.5,-0.5C87.7,15.3,84.1,30.5,76.3,44.1C68.5,57.7,56.5,69.5,42.4,76.5C28.4,83.5,14.2,85.6,0.3,85.1C-13.6,84.5,-27.2,81.4,-40.4,74.8C-53.6,68.2,-66.3,58.1,-75.1,45.2C-83.9,32.3,-88.8,16.1,-88.9,0C-89,-16.1,-84.3,-32.3,-75.2,-44.8C-66.2,-57.3,-52.7,-66.1,-38.7,-73.1C-24.8,-80.1,-12.4,-85.2,1,-87C14.4,-88.7,28.8,-87,44.7,-76.4Z" transform="translate(100 100)" />
 </svg>
 </div>
 </div>

 <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-brand-100 dark:border-slate-800 shadow-sm overflow-hidden">
 <table className="w-full text-left border-collapse">
 <thead>
 <tr className="bg-brand-50 dark:bg-slate-800 border-b border-brand-100 dark:border-slate-800">
 <th className="px-10 py-6 text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-[0.2em]">Reference ID</th>
 <th className="px-10 py-6 text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-[0.2em]">Policy Profile</th>
 <th className="px-10 py-6 text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-[0.2em]">Submission Date</th>
 <th className="px-10 py-6 text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-[0.2em]">Settle Amount</th>
 <th className="px-10 py-6 text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-[0.2em]">Status</th>
 <th className="px-10 py-6 text-[10px] font-bold text-brand-400 dark:text-slate-500 uppercase tracking-[0.2em] text-right">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-brand-50">
 {MOCK_CLAIMS.map((claim) => (
 <tr key={claim.id} className="hover:bg-brand-50 dark:bg-slate-800/30 transition-all group">
 <td className="px-10 py-8">
 <span className="font-mono text-xs font-bold text-brand-400 dark:text-slate-500 group-hover:text-brand-900 dark:text-white transition-colors uppercase tracking-widest">{claim.id}</span>
 </td>
 <td className="px-10 py-8">
 <p className="font-bold text-brand-900 dark:text-white">{claim.policyName}</p>
 </td>
 <td className="px-10 py-8">
 <div className="flex items-center gap-2 text-brand-500 dark:text-slate-400 font-medium text-sm">
 <Clock className="w-4 h-4" />
 {claim.dateFiled}
 </div>
 </td>
 <td className="px-10 py-8 font-display font-bold text-lg text-brand-900 dark:text-white">
 ₦{claim.amount.toLocaleString()}
 </td>
 <td className="px-10 py-8">
 <span className={`px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest ${
 claim.status === 'approved' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 border border-indigo-100' :
 claim.status === 'processing' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 border border-amber-100' :
 'bg-brand-50 dark:bg-slate-800 text-brand-500 dark:text-slate-400'
 }`}>
 {claim.status}
 </span>
 </td>
 <td className="px-10 py-8 text-right">
 <button className="p-3 rounded-xl border border-transparent hover:border-brand-200 hover:bg-white dark:bg-slate-900 text-brand-400 dark:text-slate-500 hover:text-brand-900 dark:text-white transition-all">
 <Download className="w-5 h-5" />
 </button>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 {showForm && (
 <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
 <motion.div 
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 className="absolute inset-0 bg-brand-900/40 backdrop-blur-sm"
 onClick={() => setShowForm(false)}
 ></motion.div>
 <motion.div 
 initial={{ opacity: 0, scale: 0.95, y: 20 }}
 animate={{ opacity: 1, scale: 1, y: 0 }}
 className="relative bg-white dark:bg-slate-900 w-full max-w-xl rounded-3xl p-8 shadow-2xl"
 >
 <h3 className="text-2xl font-bold mb-6">Lodge a Claim</h3>
 <div className="space-y-4">
 <div className="space-y-1.5">
 <label className="text-sm font-bold text-brand-600 dark:text-slate-300">Select Policy</label>
 <select className="w-full bg-brand-50 dark:bg-slate-800 border-none rounded-xl p-3">
 <option>LASG Education Shield</option>
 <option>Standard Health Plus</option>
 </select>
 </div>
 <div className="space-y-1.5">
 <label className="text-sm font-bold text-brand-600 dark:text-slate-300">Claim Amount (Estimated)</label>
 <input type="number" placeholder="Enter amount in NGN" className="w-full bg-brand-50 dark:bg-slate-800 border-none rounded-xl p-3" />
 </div>
 <div className="space-y-1.5">
 <label className="text-sm font-bold text-brand-600 dark:text-slate-300">Incident Description</label>
 <textarea rows={3} placeholder="Tell us what happened..." className="w-full bg-brand-50 dark:bg-slate-800 border-none rounded-xl p-3 resize-none" />
 </div>
 <div className="space-y-1.5">
 <label className="text-sm font-bold text-brand-600 dark:text-slate-300">Incident Documents</label>
 <div className="p-6 border-2 border-dashed border-brand-100 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center text-brand-400 dark:text-slate-500 hover:border-indigo-500 hover:text-indigo-600 transition-all cursor-pointer bg-brand-50 dark:bg-slate-800/50">
 <Upload className="w-8 h-8 mb-2" />
 <span className="text-sm font-bold">Upload evidence (Photos, Reports)</span>
 </div>
 </div>
 </div>
 <div className="mt-8 flex gap-3">
 <button onClick={() => setShowForm(false)} className="flex-1 px-6 py-3 border border-brand-200 rounded-xl font-bold hover:bg-brand-50 dark:bg-slate-800 transition-colors">Cancel</button>
 <button className="flex-1 px-6 py-3 bg-brand-900 text-white rounded-xl font-bold hover:bg-brand-800 transition-all shadow-lg" onClick={() => setShowForm(false)}>Submit Claim</button>
 </div>
 </motion.div>
 </div>
 )}
 </motion.div>
 );
};

// --- Main App ---

export default function App() {
 const [view, setView] = useState<View>('onboarding');
 const [isAuth, setIsAuth] = useState(false);

 useEffect(() => {
 // Check if we already "authenticated"
 if (localStorage.getItem('africover_auth')) {
 setIsAuth(true);
 setView('dashboard');
 }
 }, []);

 const handleLogin = () => {
 setIsAuth(true);
 localStorage.setItem('africover_auth', 'true');
 setView('dashboard');
 };

 if (!isAuth) {
 return (
 <div className="min-h-screen bg-brand-900 flex items-center justify-center p-4">
 <motion.div 
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl relative overflow-hidden"
 >
 <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500"></div>
 <div className="mb-10 text-center">
 <div className="w-16 h-16 bg-brand-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border-4 border-indigo-50 shadow-xl">
 <ShieldCheck className="w-8 h-8 text-indigo-500" />
 </div>
 <h1 className="text-3xl font-display font-bold text-brand-900 dark:text-white">Welcome Back</h1>
 <p className="text-brand-500 dark:text-slate-400 mt-2">Access your AfriCover247 digital portal</p>
 </div>

 <div className="space-y-5">
 <div className="space-y-2">
 <label className="text-sm font-bold text-brand-600 dark:text-slate-300 block">Email Address</label>
 <div className="relative">
 <input 
 type="email" 
 placeholder="name@institution.edu" 
 className="w-full bg-brand-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 focus:bg-white dark:bg-slate-900 rounded-xl p-4 pl-12 transition-all outline-none" 
 />
 <User className="w-5 h-5 text-brand-300 absolute left-4 top-4" />
 </div>
 </div>
 <div className="space-y-2">
 <label className="text-sm font-bold text-brand-600 dark:text-slate-300 block">Password</label>
 <div className="relative">
 <input 
 type="password" 
 placeholder="••••••••" 
 className="w-full bg-brand-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 focus:bg-white dark:bg-slate-900 rounded-xl p-4 pl-12 transition-all outline-none" 
 />
 <Shield className="w-5 h-5 text-brand-300 absolute left-4 top-4" />
 </div>
 </div>
 <button 
 onClick={handleLogin}
 className="w-full bg-brand-900 text-white rounded-xl p-4 font-bold shadow-xl shadow-brand-900/20 hover:bg-brand-800 hover:-translate-y-0.5 transition-all active:translate-y-0 flex items-center justify-center gap-2"
 >
 Secure Login
 <ArrowRight className="w-4 h-4" />
 </button>
 </div>

 <div className="mt-10 pt-6 border-t border-brand-50 dark:border-slate-700 text-center flex flex-col gap-3">
 <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-4">Forgot password?</button>
 <p className="text-brand-400 dark:text-slate-500 text-sm">Don't have an account? <button className="text-brand-900 dark:text-white font-bold hover:underline">Register your school</button></p>
 </div>
 </motion.div>
 
 {/* Background Decorative Elements */}
 <div className="fixed top-20 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10"></div>
 <div className="fixed bottom-20 -right-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl -z-10"></div>
 </div>
 );
 }

 return (
 <div className="min-h-screen bg-brand-50 dark:bg-slate-800 pl-[280px]">
 <Sidebar activeView={view} setView={setView} />
 
 <Header title={
        view === 'dashboard' ? 'Control Center' : 
        view === 'packages' ? 'Insurance Plans' : 
        view === 'kyc' ? 'Institutional Profile' :
        view === 'archive' ? 'Policy Archive' :
        view === 'analytics' ? 'Analytics Insights' :
        view === 'employees' ? 'Staff Management' :
        view === 'billing' ? 'Billing & Invoices' :
        view === 'documents' ? 'Document Center' :
        view === 'messages' ? 'Inbox & Alerts' :
        view === 'calendar' ? 'Calendar & Events' :
        view === 'settings' ? 'Platform Settings' :
        view === 'help' ? 'Help & Support' :
        'Claims Engine'
      } />

 <main className="p-8 max-w-7xl mx-auto pb-24">
 <AnimatePresence mode="wait">
 {view === 'dashboard' && (
 <div key="dash">
 <Dashboard onBuy={() => setView('kyc')} />
 </div>
 )}

 {view === 'packages' && (
 <motion.div 
 key="pkg"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
 >
 {PACKAGES.map((pkg) => (
 <div key={pkg.id}>
 <PackageCard pkg={pkg} onSelect={() => setView('kyc')} />
 </div>
 ))}
 </motion.div>
 )}

 {view === 'kyc' && (
 <div key="kyc">
 <KYCForm onComplete={() => {
 setView('dashboard');
 }} />
 </div>
 )}

 {view === 'claims' && (
 <div key="claims">
 <ClaimsPortal />
 </div>
 )}

 
          {view === 'archive' && (
            <div key="archive">
              <PolicyHistory />
            </div>
          )}

          
          {view === 'analytics' && (
            <div key="analytics">
              <AnalyticsInsights />
            </div>
          )}

          {(['settings', 'help', 'employees', 'billing', 'documents', 'approvals', 'messages', 'calendar'].includes(view)) && (
            <div key="placeholder" className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-[2.5rem] p-16 text-center shadow-sm max-w-3xl mx-auto mt-10">
              <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-500/10 rounded-[2rem] mx-auto flex items-center justify-center mb-8 rotate-3 transition-transform hover:rotate-6">
                  {view === 'settings' ? <Settings className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'employees' ? <Users className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'billing' ? <CreditCard className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'documents' ? <FileText className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'messages' ? <MessageSquare className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'calendar' ? <Calendar className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  <LifeBuoy className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />}
              </div>
              <h2 className="text-3xl font-display font-bold text-brand-900 dark:text-white capitalize mb-4">{view === 'messages' ? 'Inbox & Alerts' :
        view === 'calendar' ? 'Calendar & Events' : view.replace('-', ' ') + ' Module'}</h2>
              <p className="text-brand-500 dark:text-slate-400 max-w-lg mx-auto text-lg leading-relaxed">This module is currently being integrated securely with the Enterprise Infrastructure. Please check back after next deployment cycle.</p>
              <button 
                onClick={() => setView('dashboard')} 
                className="mt-10 bg-indigo-600 dark:bg-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-xl shadow-indigo-600/20 hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wide"
              >
                Return to Control Center
              </button>
            </div>
          )}

 </AnimatePresence>
 </main>

 {/* Persistent Draft Notice Overlay */}
 {view !== 'kyc' && (
 <motion.div 
 initial={{ opacity: 0, y: 100 }}
 animate={{ opacity: 1, y: 0 }}
 className="fixed bottom-6 right-6 z-40"
 >
 <div className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-2xl shadow-2xl p-4 pr-12 flex items-center gap-4 relative">
 <div className="p-2 bg-amber-50 dark:bg-amber-500/10 rounded-lg">
 <Clock className="w-5 h-5 text-amber-600" />
 </div>
 <div>
 <p className="text-xs font-bold text-brand-400 dark:text-slate-500 uppercase tracking-wider">Sync Status</p>
 <p className="text-sm font-bold text-brand-900 dark:text-white">All progress saved</p>
 </div>
 <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse absolute top-4 right-4"></div>
 </div>
 </motion.div>
 )}
 </div>
 );
}
