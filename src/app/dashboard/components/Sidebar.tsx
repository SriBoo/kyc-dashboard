'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  DocumentTextIcon,
  ChartBarIcon,
  BellIcon,
} from '@heroicons/react/24/outline';

const menuItems = [
  { name: 'Dashboard', icon: HomeIcon, href: '/dashboard' },
  { name: 'Applications', icon: DocumentTextIcon, href: '/dashboard/applications' },
  { name: 'Billing', icon: ChartBarIcon, href: '/dashboard/billing' },
  { name: 'Rate Card', icon: ChartBarIcon, href: '/dashboard/rate-card' },
  { name: 'Agreement Copy', icon: DocumentTextIcon, href: '/dashboard/agreement-copy' },
  { name: 'Notices', icon: BellIcon, href: '/dashboard/notices' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white w-64 min-h-screen p-6 shadow-lg hidden sm:block">
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600 mb-10 tracking-wide">
        Axis MF
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-100 text-blue-600 font-semibold'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}