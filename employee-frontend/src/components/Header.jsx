import React from 'react';
import { Menu } from 'lucide-react';

export default function Header({ onMenuClick }) {
  return (
    <header className="bg-white shadow-md p-4 flex items-center justify-between z-10">
      {/* Hamburger Menu (only shows on small screens) */}
      <button
        onClick={onMenuClick}
        className="text-gray-700 md:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={24} />
      </button>
      
      {/* Title */}
      <h1 className="text-xl font-bold text-gray-800 ml-2 md:ml-0">
        Employee Dashboard
      </h1>
      
      {/* Empty div to push title to the left. You can add user icons here. */}
      <div></div> 
    </header>
  );
}