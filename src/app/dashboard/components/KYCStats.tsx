'use client';

import { useEffect, useState } from 'react';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/solid';

type KYCData = {
  newKYC: number;
  modifiedKYC: number;
  change: {
    new: string;
    modified: string;
  };
};

export default function KYCStats() {
  const [data, setData] = useState<KYCData | null>(null);

  useEffect(() => {
    fetch('/api/mockData/kycs')
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  if (!data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold mb-2">New KYC</h2>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-bold text-green-600">{data.newKYC}</p>
          <span className="flex items-center text-green-500 text-sm font-medium">
            <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
            {data.change.new}
          </span>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold mb-2">Modified KYC</h2>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-bold text-red-600">{data.modifiedKYC}</p>
          <span className="flex items-center text-red-500 text-sm font-medium">
            <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
            {data.change.modified}
          </span>
        </div>
      </div>
    </div>
  );
}