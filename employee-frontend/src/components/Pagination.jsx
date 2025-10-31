import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const handlePrev = () => {
    // Go to previous page (0-indexed)
    if (currentPage > 0) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    // Go to next page (0-indexed)
    if (currentPage < totalPages - 1) {
      onPageChange(currentPage + 1);
    }
  };
  
  return (
    <nav className="flex items-center justify-between bg-white px-4 py-3 sm:px-6 rounded-lg shadow-md">
      <div className="flex-1 flex justify-between">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} className="mr-2" />
          Previous
        </button>
        
        {/* Page Count */}
        <div className="flex items-center">
          <span className="text-sm text-gray-700">
            Page <span className="font-medium">{currentPage + 1}</span> of{' '}
            <span className="font-medium">{totalPages}</span>
          </span>
        </div>
        
        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight size={18} className="ml-2" />
        </button>
      </div>
    </nav>
  );
}