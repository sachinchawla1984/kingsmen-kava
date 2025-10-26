import { useState } from "react";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  setCurrentPage: (page: PageType) => void;
}

export default function Sidebar({ isOpen, toggleSidebar, setCurrentPage }: SidebarProps) {
  const [isProcessingOpen, setIsProcessingOpen] = useState<boolean>(true);
  const toggleProcessing = () => setIsProcessingOpen(!isProcessingOpen);

  return (
    <aside
      className={`${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } fixed top-20 left-0 h-[calc(100vh-5rem)] w-80 bg-black text-white transition-transform duration-300 ease-in-out z-40 flex flex-col`}
    >
      {/* Close Button */}
      <div className="flex justify-end p-6">
        <button
          onClick={toggleSidebar}
          className="text-white hover:text-gray-300 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-6 pb-6 overflow-y-auto">
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setCurrentPage('home')}
              className="w-full text-left block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
            >
              Home
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('newPurchaseOrder')} className="w-full text-left block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors">
              New Purchase Order
            </button>            
          </li>
          
          {/* Processing Kava - Expandable Section */}
          <li>
            <button
              onClick={toggleProcessing}
              className="w-full flex items-center justify-between py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
            >
              <span>Processing Kava</span>
              <svg 
                className={`w-5 h-5 transition-transform ${isProcessingOpen ? '' : 'rotate-[-90deg]'}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Submenu */}
            {isProcessingOpen && (
              <ul className="mt-1 ml-4 space-y-1">
                <li>
                   <button onClick={() => setCurrentPage('stockItem')} className="w-full text-left block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors">
                    Confirm Order
                  </button>                    
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
                  >
                    Receive at Factory
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
                  >
                    Pre-Drying Process
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
                  >
                    Dry & Weigh
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
                  >
                    Powder Bank Process
                  </a>
                </li>
              </ul>
            )}
          </li>

          <li>
            <a
              href="#"
              className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
            >
              Inventory
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
            >
              Mix
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
            >
              Stock
            </a>
          </li>
          <li>
            <button
              onClick={() => setCurrentPage('register')}
              className="w-full flex items-center justify-between py-3 px-4 text-white hover:bg-gray-800 rounded transition-colors"
            >
              <span>Register New Supplier</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}