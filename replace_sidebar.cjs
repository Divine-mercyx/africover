const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const sidebarRegex = /const Sidebar = \(\{ activeView, setView \}: \{ activeView: View; setView: \(v: View\) => void \}\) => \{[\s\S]*?(?=const Header =)/;

const newSidebar = `const Sidebar = ({ activeView, setView }: { activeView: View; setView: (v: View) => void }) => {
  const { isDark, toggleDark } = useDarkMode();
  
  const menuGroups = [
    {
      title: 'Main Menu',
      items: [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Control Center' },
        { id: 'kyc', icon: User, label: 'Institutional Profile' },
        { id: 'packages', icon: Package, label: 'LASG Marketplace' },
        { id: 'claims', icon: History, label: 'Claims Center' },
        { id: 'archive', icon: ShieldCheck, label: 'Policy Archive' },
        { id: 'analytics', icon: BarChart3, label: 'Analytics & Reports' },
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
        <div className="flex items-center gap-3 mb-2 shrink-0">
          <div className="p-2.5 bg-brand-900 dark:bg-teal-500 rounded-xl shadow-lg shadow-brand-900/20 dark:shadow-teal-500/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-brand-900 dark:text-white">AfriCover</span>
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
                      className={\`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden \${
                        isActive 
                          ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' 
                          : 'text-brand-500 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-900 hover:text-brand-900 dark:hover:text-white font-medium'
                      }\`}
                    >
                      {isActive && <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-teal-500 opacity-20 dark:opacity-0 mix-blend-overlay"></div>}
                      <item.icon className={\`w-5 h-5 relative z-10 transition-transform group-hover:scale-110 \${isActive ? 'text-white' : 'text-brand-400 dark:text-slate-500 group-hover:text-teal-500'}\`} />
                      <span className={\`text-sm tracking-wide relative z-10 \${isActive ? 'font-bold' : 'font-medium'}\`}>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Promotional / Info Card */}
        <div className="bg-teal-50 dark:bg-teal-500/10 rounded-2xl p-5 border border-teal-100 dark:border-teal-500/20 relative overflow-hidden shrink-0 mt-4">
          <div className="relative z-10">
            <p className="text-[10px] font-bold text-teal-800 dark:text-teal-400 uppercase tracking-widest mb-1">Account Level</p>
            <p className="text-sm font-bold text-brand-900 dark:text-white mb-3">Premium Active</p>
            <div className="h-1.5 bg-teal-100 dark:bg-teal-900/50 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-teal-500 w-full rounded-full"></div>
            </div>
            <button className="w-full py-2 bg-white dark:bg-teal-500 text-teal-600 dark:text-white text-[10px] uppercase tracking-wider font-bold rounded-xl shadow-sm hover:shadow-md transition-shadow">
              Upgrade Features
            </button>
          </div>
          <Shield className="absolute -bottom-6 -right-6 w-24 h-24 text-teal-500/10 dark:text-teal-500/5 rotate-12 pointer-events-none" />
        </div>

        {/* User Card & Settings */}
        <div className="pt-4 border-t border-brand-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 mb-4 px-1">
             <div className="relative shrink-0">
               <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-slate-800 flex items-center justify-center border border-brand-200 dark:border-slate-700">
                  <User className="w-5 h-5 text-brand-600 dark:text-slate-400" />
               </div>
               <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-teal-500 rounded-full border-2 border-white dark:border-slate-950"></div>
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
               {isDark ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-teal-500" />}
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
\n`;

content = content.replace(sidebarRegex, newSidebar);
fs.writeFileSync('src/App.tsx', content);
