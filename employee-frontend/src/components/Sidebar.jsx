import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, X } from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Departments', href: '/departments', icon: Briefcase },
  ];

  // A helper component to make the nav links
  const NavLink = ({ item }) => (
    <Link
      to={item.href}
      onClick={() => setIsOpen(false)} // Close sidebar on mobile click
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
        location.pathname === item.href
          ? 'bg-gradient-to-r from-pink-500 to-teal-500 text-white shadow-md' // Active link
          : 'text-gray-700 hover:bg-gray-200' // Inactive link
      }`}
    >
      <item.icon size={20} />
      <span className="font-medium">{item.name}</span>
    </Link>
  );

  return (
    <>
      {/* Mobile overlay - shows when sidebar is open */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/50 z-20 md:hidden ${
          isOpen ? 'block' : 'hidden'
        }`}
      ></div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 w-64 bg-white shadow-xl z-30
                    transform transition-transform duration-300
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    md:translate-x-0 flex flex-col`}
      >
        {/* Logo/Title and Close button for mobile */}
        <div className="flex items-center justify-between p-4 shadow-md h-16 flex-shrink-0">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-teal-500">EMS</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-600 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink key={item.name} item={item} />
          ))}
        </nav>
      </aside>
    </>
  );
}