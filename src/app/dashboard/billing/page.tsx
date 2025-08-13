export default function BillingPage() {
  const bills = [
    { id: 'INV-001', amount: '₹5,000', date: '2024-05-01', status: 'Paid' },
    { id: 'INV-002', amount: '₹3,200', date: '2024-05-15', status: 'Pending' },
    { id: 'INV-003', amount: '₹4,800', date: '2024-06-01', status: 'Paid' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Billing</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Track billing details and payment history.
      </p>

      <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
          <tr>
            <th className="p-3 text-left">Invoice</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill.id} className="border-t border-gray-200 dark:border-gray-700">
              <td className="p-3">{bill.id}</td>
              <td className="p-3">{bill.amount}</td>
              <td className="p-3">{bill.date}</td>
              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    bill.status === 'Paid'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-yellow-100 text-yellow-600'
                  }`}
                >
                  {bill.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}