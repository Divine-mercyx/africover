const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Better Logo
const oldBrandArea = /<div className="flex flex-col">\s*<span className="font-display font-black text-2xl tracking-tight text-brand-900 dark:text-white leading-\[1\.1\]">\s*AfriCover<span className="text-indigo-500 group-hover:text-indigo-400 transition-colors">\.<\/span>\s*<\/span>\s*<span className="text-\[9px\] font-bold text-brand-400 dark:text-slate-500 tracking-\[0\.25em\] mt-1 uppercase">\s*Corporate Base\s*<\/span>\s*<\/div>/;

const newBrandArea = `<div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-brand-900 dark:bg-white text-white dark:text-brand-900 shadow-md group-hover:shadow-xl transition-all duration-300 overflow-hidden shrink-0">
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
          </div>`;

content = content.replace(oldBrandArea, newBrandArea);

// 2. New Dashboard matching the inspiration layout
const oldDashboardRegex = /const Dashboard = \(\{ onBuy \}: \{ onBuy: \(\) => void \}\) => \([\s\S]*?\);\n\nconst PackageCard/;

const newDashboard = `const Dashboard = ({ onBuy }: { onBuy: () => void }) => (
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
                <div className={\`w-10 h-10 rounded-xl \${cat.bg} flex items-center justify-center\`}>
                  <cat.icon className={\`w-5 h-5 \${cat.text}\`} />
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
                    <span className={\`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider \${
                      row.sType === 'warn' ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' :
                      row.sType === 'success' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' :
                      row.sType === 'primary' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' :
                      'bg-brand-100 text-brand-600 dark:bg-slate-700 dark:text-slate-300'
                    }\`}>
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

const PackageCard`;

content = content.replace(oldDashboardRegex, newDashboard);

fs.writeFileSync('src/App.tsx', content);
console.log('Done replacement');
