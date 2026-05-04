const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace teal color classes with indigo
content = content.replace(/teal-/g, 'indigo-');

// We also need to improve the sidebar logo area as requested.
const oldLogoRegex = /\{\/\*\s*Brand Area\s*\*\/\}[\s\S]*?<span className="font-display font-bold text-2xl tracking-tight text-brand-900 dark:text-white">AfriCover<\/span>\s*<\/div>/;

const newLogo = `{\/* Brand Area *\/}
        <div className="flex items-center gap-3.5 mb-2 shrink-0 px-2">
          <div className="relative flex items-center justify-center p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-600/30">
            <div className="absolute inset-0 bg-white/20 rounded-xl blur-[2px] mix-blend-overlay"></div>
            <ShieldCheck className="w-6 h-6 text-white relative z-10" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-2xl tracking-tight text-brand-900 dark:text-white leading-none">
              AfriCover
            </span>
            <span className="text-[10px] font-medium text-brand-500 tracking-widest mt-1 uppercase">
              Corporate
            </span>
          </div>
        </div>`;

content = content.replace(oldLogoRegex, newLogo);

fs.writeFileSync('src/App.tsx', content);
console.log('Applet updated successfully');
