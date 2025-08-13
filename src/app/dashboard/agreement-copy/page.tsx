export default function AgreementCopyPage() {
  const agreements = [
    { name: 'Distributor Agreement', date: '2024-04-01', status: 'Active' },
    { name: 'Investor Terms', date: '2023-12-15', status: 'Expired' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Agreement Copy</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Access and download agreement documents.
      </p>

      <ul className="space-y-4">
        {agreements.map((doc) => (
          <li key={doc.name} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg">
            <div className="font-semibold">{doc.name}</div>
            <div className="text-sm text-gray-500">Date: {doc.date}</div>
            <div className="text-sm text-green-500">Status: {doc.status}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}