export default function ApplicationsPage() {
  const applications = [
    { name: 'KYC Form - Rajesh', status: 'Under Review', date: '2024-05-01' },
    { name: 'KYC Form - Priya', status: 'Approved', date: '2024-05-03' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Applications</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        View and manage KYC applications submitted by users.
      </p>

      <ul className="space-y-4">
        {applications.map((app) => (
          <li key={app.name} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg">
            <div className="font-semibold">{app.name}</div>
            <div className="text-sm text-gray-500">Status: {app.status}</div>
            <div className="text-sm text-gray-400">Date: {app.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}