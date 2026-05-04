const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const oldGroups = /const menuGroups = \[[\s\S]*?\]\s*\}\s*\];/;

const newGroups = `const menuGroups = [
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
  ];`;

// Also need to import 'Calendar' from lucide-react if not there
content = content.replace(oldGroups, newGroups);

if (!content.includes('Calendar,')) {
    content = content.replace(/import\s*\{/, 'import { Calendar,');
}

fs.writeFileSync('src/App.tsx', content);
