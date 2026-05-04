const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const replacements = {
  '\\bbg-white\\b': 'bg-white dark:bg-slate-900',
  '\\bbg-brand-50\\b': 'bg-brand-50 dark:bg-slate-800',
  '\\bborder-brand-100\\b': 'border-brand-100 dark:border-slate-800',
  '\\bborder-brand-50\\b': 'border-brand-50 dark:border-slate-700',
  '\\btext-brand-900\\b': 'text-brand-900 dark:text-white',
  '\\btext-brand-600\\b': 'text-brand-600 dark:text-slate-300',
  '\\btext-brand-500\\b': 'text-brand-500 dark:text-slate-400',
  '\\btext-brand-400\\b': 'text-brand-400 dark:text-slate-500',
  '\\bbg-teal-50\\b': 'bg-teal-50 dark:bg-teal-500/10',
  '\\bbg-amber-50\\b': 'bg-amber-50 dark:bg-amber-500/10',
};

// First, remove existing dark classes as a baseline
content = content.replace(/dark:[^\s"'}]+/g, '');
// Clean up double spaces
content = content.replace(/  +/g, ' ');

for (const [pattern, replacement] of Object.entries(replacements)) {
  content = content.replace(new RegExp(pattern, 'g'), replacement);
}

fs.writeFileSync('src/App.tsx', content);
console.log('Replacements complete');
