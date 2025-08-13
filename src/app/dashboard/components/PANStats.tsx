'use client';

import { useEffect, useState } from 'react';

type PANStatsData = {
  solicited: number;
  received: number;
  consumed: number;
  pending: number;
  withImage: number;
  withoutImage: number;
};

export default function PANStats() {
  const [data, setData] = useState<PANStatsData | null>(null);

  useEffect(() => {
    fetch('/api/mockData/panStats')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        console.log('✅ Fetched PAN Stats:', json); // Debug log
        setData(json);
      })
      .catch((err) => {
        console.error('❌ Error fetching PAN Stats:', err); // Error log
      });
  }, []);

  if (!data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  const stats = [
    { label: 'With Image', value: data.withImage, color: 'text-blue-600' },
    { label: 'Without Image', value: data.withoutImage, color: 'text-indigo-600' },
    { label: 'Solicited', value: data.solicited, color: 'text-green-600' },
    { label: 'Received', value: data.received, color: 'text-yellow-600' },
    { label: 'Consumed', value: data.consumed, color: 'text-purple-600' },
    { label: 'Pending', value: data.pending, color: 'text-red-600' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg transition hover:scale-[1.02]"
        >
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">
            {stat.label}
          </h3>
          <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
}