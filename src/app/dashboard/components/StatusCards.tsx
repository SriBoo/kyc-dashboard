'use client';

import { useEffect, useState } from 'react';

type StatusData = {
  initiated: number;
  underProcess: number;
  registered: number;
  validated: number;
  hold: number;
  docsPending: number;
};

export default function StatusCards() {
  const [data, setData] = useState<StatusData | null>(null);

  useEffect(() => {
    fetch('/api/mockData/status')
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  if (!data) {
    return <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">Loading...</div>;
  }

  const cards = [
    { label: 'Initiated', value: data.initiated, color: 'bg-blue-100 text-blue-600' },
    { label: 'Under Process', value: data.underProcess, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Registered', value: data.registered, color: 'bg-green-100 text-green-600' },
    { label: 'Validated', value: data.validated, color: 'bg-indigo-100 text-indigo-600' },
    { label: 'Hold', value: data.hold, color: 'bg-red-100 text-red-600' },
    { label: 'Docs Pending', value: data.docsPending, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`p-4 rounded-xl shadow-lg ${card.color} transition hover:scale-[1.02]`}
        >
          <h3 className="text-lg font-semibold mb-2">{card.label}</h3>
          <p className="text-3xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}