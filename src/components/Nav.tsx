"use client";

import React, { useState } from "react";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  Bell,
  MessageCircle,
  UserCircle,
  MapPin,
} from "lucide-react";

interface NavbarProps {
  // Props can be added here, such as user data or a state management hook.
}

const Navbar: React.FC<NavbarProps> = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // This state simulates a user being logged in. In a real app, this would come from an authentication context.
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Define navigation links for non-logged-in users
  const nonLoggedInLinks = [
    { name: "Home", href: "#" },
    {
      name: "Products",
      href: "#",
      hasDropdown: true,
      dropdownItems: [
        { name: "New Arrivals", href: "#" },
        { name: "Featured", href: "#" },
        { name: "Categories", href: "#" },
        { name: "Seasonal", href: "#" },
      ],
    },
    {
      name: "Services",
      href: "#",
      hasDropdown: true,
      dropdownItems: [
        { name: "Consulting", href: "#" },
        { name: "Development", href: "#" },
        { name: "Support", href: "#" },
        { name: "Training", href: "#" },
      ],
    },
    { name: "About", href: "#" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="flex justify-between items-center px-8 py-4 backdrop-filter backdrop-saturate-[180%] backdrop-blur-md bg-[var(--nav-bg)] border-b border-[var(--border-color)] shadow-xl transition-all duration-300">
        <div className="nav-brand">
          <a
            href={isLoggedIn ? "#dashboard" : "#"}
            className="logo relative text-2xl font-bold uppercase tracking-wider text-[var(--primary-color)] transition-transform duration-300 hover:-translate-y-0.5 hover:text-shadow-[var(--neon-glow)] logo-after"
            style={{ textShadow: "var(--neon-glow)" }}
          >
            H2H
          </a>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-3 bg-[rgba(255,255,255,0.08)] border border-[var(--border-color)] rounded-xl transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)]"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={24} color="var(--text-color)" />
            ) : (
              <Menu size={24} color="var(--text-color)" />
            )}
          </button>
        </div>

        <div
          className={`nav-menu ${
            isMenuOpen ? "flex" : "hidden md:flex"
          } flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 lg:space-x-12 absolute md:relative top-full left-0 w-full md:w-auto p-8 md:p-0 bg-[var(--nav-bg)] md:bg-transparent backdrop-filter backdrop-saturate-[180%] backdrop-blur-md md:backdrop-blur-none transition-all duration-300`}
        >
          {/* Conditional rendering for logged-in vs. non-logged-in users */}
          {isLoggedIn ? (
            // Logged-In Navigation
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 list-none p-0 m-0">
              {/* Location Selection with search bar */}
              <div className="search-container relative flex items-center">
                <input
                  type="text"
                  className="search-input w-[180px] p-2 pl-10 pr-4 rounded-full border border-transparent bg-[rgba(255,255,255,0.08)] text-[var(--text-color)] transition-all duration-300 focus:outline-none focus:bg-[rgba(255,255,255,0.15)] focus:w-[240px] focus:shadow-[0_0_0_2px_rgba(33,150,243,0.3)]"
                  placeholder="Select Location"
                />
                <MapPin
                  size={18}
                  className="absolute left-3 text-[var(--text-color)]"
                />
              </div>

              {/* Notifications Icon */}
              <a
                href="#notifications"
                className="nav-icon relative p-2 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)]"
              >
                <Bell size={24} color="var(--text-color)" />
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs flex items-center justify-center -mt-1 -mr-1 text-white">
                  2
                </span>
              </a>

              {/* Chats Icon */}
              <a
                href="#chats"
                className="nav-icon relative p-2 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)]"
              >
                <MessageCircle size={24} color="var(--text-color)" />
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs flex items-center justify-center -mt-1 -mr-1 text-white">
                  5
                </span>
              </a>

              {/* Profile Icon with Dropdown */}
              <div className="relative group">
                <a
                  href="#"
                  className="nav-icon relative flex items-center gap-1 p-2 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)]"
                >
                  <UserCircle size={24} color="var(--text-color)" />
                </a>
                <ul className="dropdown hidden group-hover:block absolute top-[calc(100%+10px)] right-0 min-w-[180px] bg-[var(--dropdown-bg)] backdrop-filter backdrop-saturate-[180%] backdrop-blur-md border border-[var(--border-color)] rounded-xl p-2 opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 group-hover:scale-100 shadow-lg transition-all duration-300 dropdown-before z-10">
                  <li>
                    <a
                      href="#profile"
                      className="block p-3 rounded-xl transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)] hover:translate-x-1"
                    >
                      Profile
                    </a>
                  </li>
                  <li>
                    <a
                      href="#settings"
                      className="block p-3 rounded-xl transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)] hover:translate-x-1"
                    >
                      Settings
                    </a>
                  </li>
                  <li>
                    <a
                      href="#logout"
                      className="block p-3 rounded-xl transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)] hover:translate-x-1"
                    >
                      Sign Out
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            // Non-Logged-In Navigation
            <ul className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 list-none p-0 m-0">
              {nonLoggedInLinks.map((link) => (
                <li
                  key={link.name}
                  className={`relative group ${
                    link.hasDropdown ? "has-dropdown" : ""
                  }`}
                >
                  <a
                    href={link.href}
                    className="nav-link relative flex items-center gap-1 font-medium text-[var(--text-color)] p-2 rounded-xl transition-all duration-300 hover:text-[var(--primary-color)] hover:shadow-2xl hover:bg-[rgba(255,255,255,0.05)] hover:-translate-y-0.5"
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <ChevronDown
                        size={14}
                        className="transition-transform duration-300 group-hover:rotate-180"
                      />
                    )}
                  </a>
                  {link.hasDropdown && (
                    <ul className="dropdown hidden group-hover:block absolute top-[calc(100%+10px)] left-0 min-w-[220px] bg-[var(--dropdown-bg)] backdrop-filter backdrop-saturate-[180%] backdrop-blur-md border border-[var(--border-color)] rounded-xl p-2 opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 group-hover:scale-100 shadow-lg transition-all duration-300 dropdown-before z-10">
                      {link.dropdownItems.map((item) => (
                        <li key={item.name}>
                          <a
                            href={item.href}
                            className="block p-3 rounded-xl transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)] hover:translate-x-1"
                          >
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              {/* Sign In button for non-logged-in users */}
              <li className="nav-item ml-auto">
                <a
                  href="#signin"
                  className="px-4 py-2 font-semibold bg-[var(--primary-color)] text-white rounded-xl transition-transform duration-300 hover:bg-blue-700"
                >
                  Sign In
                </a>
              </li>
            </ul>
          )}
        </div>
      </nav>
      {/* Temporary button to toggle user state for demonstration */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsLoggedIn(!isLoggedIn)}
          className="px-4 py-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          {isLoggedIn ? "Log Out" : "Log In"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
