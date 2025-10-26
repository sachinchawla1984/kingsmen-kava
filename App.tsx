'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import HomePage from '@/components/HomePage';
import RegisterSupplier from '@/components/RegisterSupplier';
import NewPurchaseOrder from '@/components/NewPurchaseOrder';
import ConfirmedOrderData from '@/components/ConfirmedOrderData';
import StockItem from '@/components/StockItem';

type PageType = 'home' | 'register' | 'newPurchaseOrder' | 'confirmedOrderData' | 'stockItem';

export default function App() {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Header toggleSidebar={toggleSidebar} />
      
      <Sidebar 
        isOpen={isOpen} 
        toggleSidebar={toggleSidebar}
        setCurrentPage={setCurrentPage}
      />

      <main className={`flex-1 pt-20 transition-all duration-300 ${isOpen ? 'lg:ml-80' : 'ml-0'}`}>
        <div className="p-8">
          <div className="max-w-6xl m x-auto">
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'register' && <RegisterSupplier setCurrentPage={setCurrentPage} />}
            {currentPage === 'newPurchaseOrder' && <NewPurchaseOrder setCurrentPage={setCurrentPage} />}
            {currentPage === 'confirmedOrderData' && <ConfirmedOrderData setCurrentPage={setCurrentPage} />}
            {currentPage === 'stockItem' && <StockItem setCurrentPage={setCurrentPage} />}
          </div>
        </div>
      </main>

      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30 top-20"
        />
      )}
    </div>
  );
}