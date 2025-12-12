import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const SidebarLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Simple, clean tailwind styles
  const linkClasses = ({ isActive }) =>
    isActive
      ? "px-3 py-2 rounded text-blue-700 "
      : "px-3 py-2 rounded text-gray-700 hover:bg-blue-100";

  return (
    <div className="flex min-h-screen">

      {/* Mobile button */}
      
        {!isOpen && <button
        className="sm:hidden fixed top-4 left-4 text-gray-800 bg-text-white px-2 rounded z-50"
        onClick={() => setIsOpen(true)}
      >
        ☰
      </button>}
    
     

      {/* Sidebar */}
      <aside
        className={`
          fixed sm:static top-0 left-0
          h-full w-64 p-6 bg-gray-100
          transition-transform duration-300 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0"}
        `}
      >
        <button
          className="sm:hidden mb-4 text-gray-600" 
          onClick={() => setIsOpen(false)}
        >
          ✕ Close
        </button>

        <nav className="flex flex-col justify-between h-full text-sm gap-6">

          {/* Section 1 */}
          
            <h2 className="text-xs font-semibold uppercase text-blue-600 mb-3">
              Getting Started
            </h2>

            <div className="flex flex-col space-y-1">
              <NavLink to="day1" className={linkClasses} onClick={() => setIsOpen(false)}>Day 1</NavLink>
              <NavLink to="day2" className={linkClasses} onClick={() => setIsOpen(false)}>Day 2</NavLink>
              <NavLink to="day3" className={linkClasses} onClick={() => setIsOpen(false)}>Day 3</NavLink>
              <NavLink to="day4" className={linkClasses} onClick={() => setIsOpen(false)}>Day 4</NavLink>
              <NavLink to="day5" className={linkClasses} onClick={() => setIsOpen(false)}>Day 5</NavLink>
              <NavLink to="day6" className={linkClasses} onClick={() => setIsOpen(false)}>Day 6</NavLink>
              <NavLink to="day7" className={linkClasses} onClick={() => setIsOpen(false)}>Day 7</NavLink>
              <NavLink to="day8" className={linkClasses} onClick={() => setIsOpen(false)}>Day 8</NavLink>
              <NavLink to="day9" className={linkClasses} onClick={() => setIsOpen(false)}>Day 9</NavLink>
            </div>
          

          {/* Section 2 */}
           <h2 className="text-xs font-semibold uppercase text-gray-600 mb-3">
              Page
            </h2>
          <div className="flex flex-col space-y-1">
              <NavLink to="/layout" className={linkClasses} onClick={() => setIsOpen(false)}>user</NavLink>
              <NavLink to="about" className={linkClasses} onClick={() => setIsOpen(false)}>setting</NavLink>
            
            </div>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

    </div>
  );
};

export default SidebarLayout;
