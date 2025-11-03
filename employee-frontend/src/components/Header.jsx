import React from 'react';
import { Menu } from 'lucide-react';

export default function Header({ onMenuClick }) {
  return (
    <header className="bg-white shadow-md p-4 flex items-center justify-between z-10 h-16">
      {/* Hamburger Menu (only shows on small screens) */}
      <button
        onClick={onMenuClick}
        className="text-gray-700 md:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={24} />
      </button>
      
      {/* Title */}
      <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-teal-500 ml-2 md:ml-0">
        Dashboard
      </h1>
      
      {/* Empty div to push title to the left. You can add user icons here. */}
      <div></div> 
    </header>
  );
}