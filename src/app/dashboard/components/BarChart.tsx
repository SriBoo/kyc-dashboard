'use client';

import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale);

const data = {
  labels: ['Today', 'Yesterday'],
  datasets: [
    {
      label: 'Individual',
      data: [956, 400],
      backgroundColor: '#3b82f6',
    },
    {
      label: 'Non-Individual',
      data: [250, 300],
      backgroundColor: '#10b981',
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    tooltip: {
      enabled: true,
    },
  },
};

export default function BarChart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-6">
      <h2 className="text-lg font-semibold mb-2">Individual vs Non-Individual</h2>
      <Bar data={data} options={options} />
    </div>
  );
}