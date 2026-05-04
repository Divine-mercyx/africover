const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Update View type
content = content.replace(
  /type View = [^;]*;/,
  "type View = 'dashboard' | 'packages' | 'buy' | 'claims' | 'onboarding' | 'kyc' | 'archive' | 'analytics' | 'settings' | 'help' | 'employees' | 'billing' | 'documents' | 'approvals' | 'messages';"
);

// Update Lucide imports
content = content.replace(
  /import \{([^}]*?)\} from 'lucide-react';/,
  (match, p1) => {
    let imports = p1.split(',').map(s => s.trim());
    const newImports = ['Users', 'CreditCard', 'FileText', 'CheckSquare', 'MessageSquare', 'Bell'];
    newImports.forEach(imp => {
      if (imp && !imports.includes(imp)) imports.push(imp);
    });
    return `import {\n  ${imports.filter(Boolean).join(',\n  ')}\n} from 'lucide-react';`;
  }
);

// Update sidebar items
const oldGroups = /const menuGroups = \[\s*\{\s*title: 'Main Menu',[\s\S]*?\]\s*\}\s*\];/;
const newGroups = `const menuGroups = [
    {
      title: 'Overview',
      items: [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Control Center' },
        { id: 'analytics', icon: BarChart3, label: 'Analytics Insights' },
        { id: 'messages', icon: MessageSquare, label: 'Inbox & Alerts' },
      ]
    },
    {
      title: 'Insurance',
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
  ];`;

content = content.replace(oldGroups, newGroups);

// Update Header conditionals
const oldHeader = /<Header title=\{[\s\S]*?\} \/>/;
const newHeader = `<Header title={
        view === 'dashboard' ? 'Control Center' : 
        view === 'packages' ? 'Insurance Plans' : 
        view === 'kyc' ? 'Institutional Profile' :
        view === 'archive' ? 'Policy Archive' :
        view === 'analytics' ? 'Analytics Insights' :
        view === 'employees' ? 'Staff Management' :
        view === 'billing' ? 'Billing & Invoices' :
        view === 'documents' ? 'Document Center' :
        view === 'messages' ? 'Inbox & Alerts' :
        view === 'settings' ? 'Platform Settings' :
        view === 'help' ? 'Help & Support' :
        'Claims Engine'
      } />`;

content = content.replace(oldHeader, newHeader);

// Update placeholders in AnimatePresence
const oldPlaceholders = /\{\(view === 'analytics'[\s\S]*?\n\s*\)\s*\}/;
const newPlaceholders = `{(['analytics', 'settings', 'help', 'employees', 'billing', 'documents', 'approvals', 'messages'].includes(view)) && (
            <div key="placeholder" className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-[2.5rem] p-16 text-center shadow-sm max-w-3xl mx-auto mt-10">
              <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-500/10 rounded-[2rem] mx-auto flex items-center justify-center mb-8 rotate-3 transition-transform hover:rotate-6">
                 {view === 'analytics' ? <BarChart3 className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'settings' ? <Settings className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'employees' ? <Users className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'billing' ? <CreditCard className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'documents' ? <FileText className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  view === 'messages' ? <MessageSquare className="w-12 h-12 text-indigo-600 dark:text-indigo-400" /> :
                  <LifeBuoy className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />}
              </div>
              <h2 className="text-3xl font-display font-bold text-brand-900 dark:text-white capitalize mb-4">{view === 'messages' ? 'Inbox & Alerts' : view.replace('-', ' ') + ' Module'}</h2>
              <p className="text-brand-500 dark:text-slate-400 max-w-lg mx-auto text-lg leading-relaxed">This module is currently being integrated securely with the Enterprise Infrastructure. Please check back after next deployment cycle.</p>
              <button 
                onClick={() => setView('dashboard')} 
                className="mt-10 bg-indigo-600 dark:bg-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-xl shadow-indigo-600/20 hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wide"
              >
                Return to Control Center
              </button>
            </div>
          )}`;

content = content.replace(oldPlaceholders, newPlaceholders);

fs.writeFileSync('src/App.tsx', content);
console.log('Applet updated with more views');
