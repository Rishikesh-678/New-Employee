// import React from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// export default function Pagination({ currentPage, totalPages, onPageChange }) {
//   const handlePrev = () => {
//     // Go to previous page (0-indexed)
//     if (currentPage > 0) {
//       onPageChange(currentPage - 1);
//     }
//   };

//   const handleNext = () => {
//     // Go to next page (0-indexed)
//     if (currentPage < totalPages - 1) {
//       onPageChange(currentPage + 1);
//     }
//   };
  
//   return (
//     <nav className="flex items-center justify-between bg-white px-4 py-3 sm:px-6 rounded-lg shadow-md">
//       <div className="flex-1 flex justify-between">
//         {/* Previous Button */}
//         <button
//           onClick={handlePrev}
//           disabled={currentPage === 0}
//           className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <ChevronLeft size={18} className="mr-2" />
//           Previous
//         </button>
        
//         {/* Page Count */}
//         <div className="flex items-center">
//           <span className="text-sm text-gray-700">
//             Page <span className="font-medium">{currentPage + 1}</span> of{' '}
//             <span className="font-medium">{totalPages}</span>
//           </span>
//         </div>
        
//         {/* Next Button */}
//         <button
//           onClick={handleNext}
//           disabled={currentPage === totalPages - 1}
//           className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Next
//           <ChevronRight size={18} className="ml-2" />
//         </button>
//       </div>
//     </nav>
//   );
// }
import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

// A small helper component for the page number buttons
const PageButton = ({ number, isActive, onClick, disabled = false, content = null }) => {
  const handleClick = () => {
    if (onClick && number !== undefined) {
      onClick(number);
    }
  };

  const activeClasses = "z-10 bg-gradient-to-r from-pink-50 to-teal-50 border-pink-500 text-pink-600";
  const defaultClasses = "bg-white border-gray-300 text-gray-500 hover:bg-gray-50";
  const disabledClasses = "bg-white border-gray-300 text-gray-400 cursor-not-allowed";

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center w-10 h-10 border text-sm font-medium rounded-md
        ${disabled ? disabledClasses : (isActive ? activeClasses : defaultClasses)}
      `}
    >
      {/* Show the page number (plus 1, since it's 0-indexed) or custom content (like '...') */}
      {content || (number + 1)}
    </button>
  );
};


export default function Pagination({ currentPage, totalPages, onPageChange }) {
  
  // --- Helper function to generate the list of page numbers ---
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5; // Total number of page buttons to show
    const ellipsis = <PageButton key="ellipsis" disabled={true} content={<MoreHorizontal size={16} />} />;

    if (totalPages <= maxPagesToShow + 2) {
      // If 7 or fewer pages, show all page numbers
      for (let i = 0; i < totalPages; i++) {
        pages.push(<PageButton key={i} number={i} isActive={i === currentPage} onClick={onPageChange} />);
      }
    } else {
      // If more than 7 pages, add ellipsis logic
      
      // Always show first page
      pages.push(<PageButton key={0} number={0} isActive={0 === currentPage} onClick={onPageChange} />);

      // Calculate start and end for middle pages
      let start = Math.max(1, currentPage - Math.floor((maxPagesToShow - 2) / 2));
      let end = Math.min(totalPages - 2, start + maxPagesToShow - 3);
      
      // Adjust start if end is at the limit
      start = Math.max(1, end - maxPagesToShow + 3);

      // Show '...' if needed at the start
      if (start > 1) {
        pages.push(React.cloneElement(ellipsis, { key: "start-ellipsis" }));
      }
      
      // Show middle pages
      for (let i = start; i <= end; i++) {
        pages.push(<PageButton key={i} number={i} isActive={i === currentPage} onClick={onPageChange} />);
      }
      
      // Show '...' if needed at the end
      if (end < totalPages - 2) {
        pages.push(React.cloneElement(ellipsis, { key: "end-ellipsis" }));
      }

      // Always show last page
      pages.push(<PageButton key={totalPages - 1} number={totalPages - 1} isActive={totalPages - 1 === currentPage} onClick={onPageChange} />);
    }
    
    return pages;
  };
  // --- End of helper function ---

  const handlePrev = () => {
    if (currentPage > 0) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <nav className="flex items-center justify-between bg-white px-4 py-3 sm:px-6 rounded-lg shadow-md">
      {/* Previous Button */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 0}
        className="relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Page Numbers (only shows on screens 'sm' and larger) */}
      <div className="hidden sm:flex sm:items-center sm:gap-1">
        {getPageNumbers()}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages - 1}
        className="relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}