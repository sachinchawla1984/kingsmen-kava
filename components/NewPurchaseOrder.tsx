import { useState } from "react";

// NewPurchaseOrder.tsx
interface NewPurchaseOrderProps {
  setCurrentPage: (page: PageType) => void;
}

interface PurchaseOrderData {
  supplier: string;
  pickupDate: string;
  quantity: string;
  price: string;
  notes: string;
}

export default function NewPurchaseOrder({ setCurrentPage }: NewPurchaseOrderProps) {
  const [formData, setFormData] = useState<PurchaseOrderData>({
    supplier: '',
    pickupDate: '',
    quantity: '',
    price: '',
    notes: ''
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showDropdown, setShowDropdown] = useState<boolean>(false);

  const suppliers = ['Supplier A', 'Supplier B', 'Supplier C', 'Farm XYZ', 'Green Valley Farm'];

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
  };

  const handleSupplierSelect = (supplier: string) => {
    setFormData({ ...formData, supplier });
    setSearchQuery(supplier);
    setShowDropdown(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Purchase Order submitted:', formData);
    alert('Purchase Order processed successfully!');
    setCurrentPage('home');
    setFormData({ supplier: '', pickupDate: '', quantity: '', price: '', notes: '' });
    setSearchQuery('');
  };

  const handleCancel = () => {
    setCurrentPage('home');
    setFormData({ supplier: '', pickupDate: '', quantity: '', price: '', notes: '' });
    setSearchQuery('');
  };

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">New Purchase Order</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search & Select Supplier</label>
            
            <div className="relative mb-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setShowDropdown(true)}
                placeholder="Search supplier..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {showDropdown && searchQuery && filteredSuppliers.length > 0 && (
              <div className="absolute z-10 w-full max-w-2xl bg-white border border-gray-300 rounded-md shadow-lg mt-1">
                {filteredSuppliers.map((supplier, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSupplierSelect(supplier)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    {supplier}
                  </button>
                ))}
              </div>
            )}

            <div className="relative">
              <select
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
                required
              >
                <option value="">Select supplier</option>
                {suppliers.map((supplier, index) => (
                  <option key={index} value={supplier}>{supplier}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pick-up Date</label>
              <input
                type="date"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (kg)</label>
              <input
                type="text"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Enter quantity..."
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Price ($/kg)</label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Enter quantity..."
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Add any additional notes about this supplier..."
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-4">
            <button type="button" onClick={handleCancel} className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              CANCEL
            </button>
            <button type="submit" className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
              PROCESS ORDER
            </button>
          </div>
        </form>
      </div>
    </>
  );
}