export default function NoticesPage() {
  const notices = [
    { title: 'System Maintenance', date: '2024-06-01', message: 'Scheduled downtime from 2–4 AM.' },
    { title: 'New KYC Rules', date: '2024-05-20', message: 'Updated guidelines for PAN verification.' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Notices</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        View system notices and alerts.
      </p>

      <ul className="space-y-4">
        {notices.map((notice) => (
          <li key={notice.title} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg">
            <div className="font-semibold">{notice.title}</div>
            <div className="text-sm text-gray-500">Date: {notice.date}</div>
            <div className="text-sm text-gray-400">{notice.message}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}