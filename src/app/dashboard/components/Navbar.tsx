'use client';

import { usePathname } from 'next/navigation';
import { BellIcon } from '@heroicons/react/24/outline';

function formatBreadcrumb(path: string) {
  const segments = path.split('/').filter(Boolean);
  return segments.map((seg, i) => {
    const label = seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return (
      <span key={i} className="text-sm text-gray-500 dark:text-gray-300">
        {i > 0 && ' / '}
        {label}
      </span>
    );
  });
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-800 shadow">
      <div className="flex items-center gap-2">
        {formatBreadcrumb(pathname)}
      </div>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm"
        />
        <BellIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        <div className="text-sm text-gray-700 dark:text-gray-200">
          Madhu Kumar V <span className="ml-2 text-xs text-gray-500">May 19, 2024</span>
        </div>
      </div>
    </header>
  );
}