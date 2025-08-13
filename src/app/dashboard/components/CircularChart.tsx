'use client';

import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useEffect, useState } from 'react';

ChartJS.register(ArcElement, Tooltip, Legend);

type PANData = {
  solicited: number;
  received: number;
  consumed: number;
  pending: number;
};

export default function CircularChart() {
  const [data, setData] = useState<PANData | null>(null);

  useEffect(() => {
    fetch('/api/mockData/panStats')
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  if (!data) {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg h-64 animate-pulse">
        Loading chart...
      </div>
    );
  }

  const chartData = {
    labels: ['Solicited', 'Received', 'Consumed', 'Pending'],
    datasets: [
      {
        data: [data.solicited, data.received, data.consumed, data.pending],
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#6b7280',
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
        PANs Solicited Overview
      </h2>
      <div className="flex justify-center">
        <div className="w-64 h-64">
          <Doughnut data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}