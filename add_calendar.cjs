const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /type View = [^;]*;/,
  "type View = 'dashboard' | 'packages' | 'buy' | 'claims' | 'onboarding' | 'kyc' | 'archive' | 'analytics' | 'settings' | 'help' | 'employees' | 'billing' | 'documents' | 'approvals' | 'messages' | 'calendar';"
);

// Add calendar to placeholders condition
content = content.replace(
  /\(\['analytics', 'settings', 'help', 'employees', 'billing', 'documents', 'approvals', 'messages'\]/,
  "(['analytics', 'settings', 'help', 'employees', 'billing', 'documents', 'approvals', 'messages', 'calendar']"
);

// Update Header logic
content = content.replace(
  /view === 'messages' \? 'Inbox & Alerts' :/g,
  "view === 'messages' ? 'Inbox & Alerts' :\n        view === 'calendar' ? 'Calendar & Events' :"
);

// Update placeholder icon logic
content = content.replace(
  /view === 'messages' \? <MessageSquare className="w-12 h-12 text-indigo-600 dark:text-indigo-400" \/> :/g,
  "view === 'messages' ? <MessageSquare className=\"w-12 h-12 text-indigo-600 dark:text-indigo-400\" /> :\n                  view === 'calendar' ? <Calendar className=\"w-12 h-12 text-indigo-600 dark:text-indigo-400\" /> :"
);

fs.writeFileSync('src/App.tsx', content);
