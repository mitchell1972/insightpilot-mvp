'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/insights', label: 'AI Insights', icon: '🧠' },
  { href: '/integrations', label: 'Integrations', icon: '🔗' },
  { href: '/billing', label: 'Billing', icon: '💳' },
  { href: '/admin', label: 'Admin', icon: '⚙️' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const basePath = '/insightpilot-mvp';

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-5 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">IP</span>
          </div>
          <div>
            <h1 className="font-bold text-sm">InsightPilot</h1>
            <p className="text-xs text-gray-400">AI Business Intelligence</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3">
        <div className="space-y-1">
          {navItems.map((item) => {
            const fullHref = item.href === '/' ? basePath : `${basePath}${item.href}`;
            const isActive = item.href === '/'
              ? pathname === basePath || pathname === basePath + '/'
              : pathname.startsWith(fullHref);

            return (
              <Link
                key={item.href}
                href={fullHref}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-violet-600/20 text-violet-300'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-violet-600 rounded-full flex items-center justify-center text-xs font-bold">
            SC
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Sarah Chen</p>
            <p className="text-xs text-gray-400 truncate">Acme Corp</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
