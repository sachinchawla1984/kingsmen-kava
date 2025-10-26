import { useState } from 'react';

interface StockItem {
  id: number;
  supplier: string;
  lastUpdated: string;
  currentStep: string;
}

export default function ViewAllStocksScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stocks] = useState<StockItem[]>([
    { id: 312, supplier: "SO12 Paddy's Farm", lastUpdated: '07-04-2025', currentStep: 'Confirmed Product' },
    { id: 313, supplier: 'Supplier A', lastUpdated: '07-03-2025', currentStep: 'Receiving Product' },
    { id: 314, supplier: 'Supplier B', lastUpdated: '07-02-2025', currentStep: 'Pre-Drying' },
    { id: 315, supplier: 'Supplier C', lastUpdated: '07-07-2025', currentStep: 'Confirmed Product' },
    { id: 316, supplier: 'Supplier B', lastUpdated: '07-02-2025', currentStep: 'Dry & Weigh' },
    { id: 317, supplier: 'Supplier D', lastUpdated: '07-02-2025', currentStep: 'Powder Bank' }
  ]);

  const filteredStocks = stocks.filter(stock =>
    stock.id.toString().includes(searchQuery) ||
    stock.supplier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStepColor = (step: string) => {
    switch (step) {
      case 'Confirmed Product':
        return 'bg-green-500';
      case 'Receiving Product':
        return 'bg-yellow-500';
      case 'Pre-Drying':
        return 'bg-blue-500';
      case 'Dry & Weigh':
        return 'bg-red-500';
      case 'Powder Bank':
        return 'bg-pink-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
      <>
      <div className="max-w-7xl mx-auto px-6">
        {/* Title Section */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">View All Stocks</h1>
          <p className="text-gray-600">Monitor all stocks across different process steps</p>
        </div>

        {/* Stock Process Inventory Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* Card Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded font-medium">
                Step 1 of 5
              </span>
              <h2 className="text-xl font-semibold text-gray-800">Stock Process Inventory</h2>
            </div>

            <div className="flex items-center gap-3">
              {/* Search Input */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stocks..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64"
                />
              </div>

              {/* Filter Button */}
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Stock ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Supplier</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Last Updated</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Current Step</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStocks.map((stock) => (
                  <tr key={stock.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-gray-800 font-medium">{stock.id}</td>
                    <td className="py-4 px-4 text-gray-800">{stock.supplier}</td>
                    <td className="py-4 px-4 text-gray-600">{stock.lastUpdated}</td>
                    <td className="py-4 px-4">
                      <span className={`${getStepColor(stock.currentStep)} text-white px-4 py-1.5 rounded text-sm font-medium inline-block min-w-[140px] text-center`}>
                        {stock.currentStep}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Select
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredStocks.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No stocks found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      </>
  );
}