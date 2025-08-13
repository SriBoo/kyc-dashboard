export default function ProgressBars() {
  const data = [
    { label: 'RI - Individual', value: 70, color: 'bg-blue-600' },
    { label: 'NRI - Individual', value: 30, color: 'bg-green-600' },
    { label: 'RI - Non-Individual', value: 60, color: 'bg-purple-600' },
    { label: 'NRI - Non-Individual', value: 40, color: 'bg-yellow-600' },
  ];

  return (
    <div className="space-y-4">
      {data.map((item) => (
        <div key={item.label}>
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{item.value}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div className={`${item.color} h-4 rounded-full`} style={{ width: `${item.value}%` }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}