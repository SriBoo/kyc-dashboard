export default function RateCardPage() {
  const rates = [
    { service: 'KYC Verification', price: '₹500' },
    { service: 'PAN Validation', price: '₹300' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Rate Card</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        View service rates and pricing breakdown.
      </p>

      <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <thead className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
          <tr>
            <th className="p-3 text-left">Service</th>
            <th className="p-3 text-left">Price</th>
          </tr>
        </thead>
        <tbody>
          {rates.map((rate) => (
            <tr key={rate.service} className="border-t border-gray-200 dark:border-gray-700">
              <td className="p-3">{rate.service}</td>
              <td className="p-3">{rate.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}