"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Bell,
  MessageCircle,
  UserCircle,
  LayoutDashboard,
  Search,
  Plane,
  Send,
  Package,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  MapPin,
} from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<"sender" | "traveler">("sender");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Navigation items based on user role
  const navigationItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      description: "Overview & quick actions",
      roles: ["sender", "traveler"],
    },
    {
      name: "Send Package",
      href: "/search",
      icon: Send,
      description: "Find travelers for your packages",
      roles: ["sender"],
    },
    {
      name: "My Trips",
      href: "/trips",
      icon: Plane,
      description: "Manage your travel routes",
      roles: ["traveler"],
    },
    {
      name: "Search",
      href: "/search",
      icon: Search,
      description: "Find packages or trips",
      roles: ["sender", "traveler"],
      children: [
        {
          name: "Find Travelers",
          href: "/search/trips",
          description: "Search for travelers on your route",
          roles: ["sender"]
        },
        {
          name: "Find Packages", 
          href: "/search/packages",
          description: "Search for packages to deliver",
          roles: ["traveler"]
        }
      ]
    },
    {
      name: "Transactions",
      href: "/dashboard",
      icon: Package,
      description: "Track your deliveries",
      roles: ["sender", "traveler"],
    },
  ];

  const filteredNavigation = navigationItems.filter((item) =>
    item.roles.includes(userRole)
  );

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="flex justify-between items-center px-8 py-4 backdrop-filter backdrop-saturate-[180%] backdrop-blur-md bg-[var(--nav-bg)] border-b border-[var(--border-color)] shadow-xl transition-all duration-300">
        {/* Logo */}
        <div className="nav-brand">
          <Link
            href="/"
            className="logo relative text-2xl font-bold uppercase tracking-wider text-[var(--primary-color)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            H2H
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Role Toggle */}
          <div className="flex items-center bg-[rgba(255,255,255,0.08)] rounded-full p-1 border border-[var(--border-color)]">
            <button
              onClick={() => setUserRole("sender")}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                userRole === "sender"
                  ? "bg-blue-500 text-white shadow-lg"
                  : "text-[var(--text-color)] hover:bg-[rgba(255,255,255,0.1)]"
              }`}
            >
              <Send size={14} className="inline mr-1" />
              Sender
            </button>
            <button
              onClick={() => setUserRole("traveler")}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                userRole === "traveler"
                  ? "bg-purple-500 text-white shadow-lg"
                  : "text-[var(--text-color)] hover:bg-[rgba(255,255,255,0.1)]"
              }`}
            >
              <Plane size={14} className="inline mr-1" />
              Traveler
            </button>
          </div>

          {/* Main Navigation Links */}
          {filteredNavigation.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-[var(--text-color)] transition-all duration-300 hover:text-[var(--primary-color)] hover:bg-[rgba(255,255,255,0.05)] relative"
                title={item.description}
              >
                <IconComponent size={18} />
                <span className="hidden lg:inline">{item.name}</span>
              </Link>
            );
          })}

          {/* Location Search */}
          <div className="relative flex items-center">
            <input
              type="text"
              className="w-[140px] p-2 pl-8 pr-3 rounded-full border border-transparent bg-[rgba(255,255,255,0.08)] text-[var(--text-color)] text-sm transition-all duration-300 focus:outline-none focus:bg-[rgba(255,255,255,0.15)] focus:w-[180px]"
              placeholder="Location"
            />
            <MapPin
              size={14}
              className="absolute left-2.5 text-[var(--text-color)]"
            />
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-2">
            {/* Notifications */}
            <Link
              href="/notifications"
              className="relative p-2 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)] group"
              title="Notifications"
            >
              <Bell size={18} color="var(--text-color)" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                3
              </span>
            </Link>

            {/* Messages/Support */}
            <Link
              href="/support"
              className="relative p-2 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)] group"
              title="Support & Messages"
            >
              <MessageCircle size={18} color="var(--text-color)" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                2
              </span>
            </Link>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "profile" ? null : "profile"
                  )
                }
                className="flex items-center gap-1 p-2 rounded-full transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)]"
                title="Profile Menu"
              >
                <UserCircle size={18} color="var(--text-color)" />
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${
                    activeDropdown === "profile" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {activeDropdown === "profile" && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-[var(--dropdown-bg)] backdrop-filter backdrop-saturate-[180%] backdrop-blur-md border border-[var(--border-color)] rounded-xl p-2 shadow-xl z-50">
                  <div className="px-3 py-2 border-b border-[var(--border-color)] mb-2">
                    <p className="font-semibold text-[var(--text-color)]">
                      John Doe
                    </p>
                    <p className="text-sm text-gray-400 capitalize">
                      {userRole}
                    </p>
                  </div>

                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </Link>

                  <Link
                    href="/trips"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <Plane size={16} />
                    <span>My Trips</span>
                  </Link>

                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </Link>

                  <Link
                    href="/support"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-[rgba(33,150,243,0.15)] hover:text-[var(--primary-color)]"
                    onClick={() => setActiveDropdown(null)}
                  >
                    <HelpCircle size={16} />
                    <span>Help & Support</span>
                  </Link>

                  <div className="border-t border-[var(--border-color)] mt-2 pt-2">
                    <button className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-red-500/10 hover:text-red-400 w-full text-left">
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-3 bg-[rgba(255,255,255,0.08)] border border-[var(--border-color)] rounded-xl transition-all duration-300 hover:bg-[rgba(255,255,255,0.15)]"
          >
            {isMenuOpen ? (
              <X size={24} color="var(--text-color)" />
            ) : (
              <Menu size={24} color="var(--text-color)" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[var(--nav-bg)] backdrop-filter backdrop-saturate-[180%] backdrop-blur-md border-b border-[var(--border-color)] p-6 md:hidden">
            {/* Role Toggle Mobile */}
            <div className="flex items-center justify-center bg-[rgba(255,255,255,0.08)] rounded-full p-1 border border-[var(--border-color)] mb-6">
              <button
                onClick={() => setUserRole("sender")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  userRole === "sender"
                    ? "bg-blue-500 text-white shadow-lg"
                    : "text-[var(--text-color)] hover:bg-[rgba(255,255,255,0.1)]"
                }`}
              >
                <Send size={16} className="inline mr-2" />
                Sender
              </button>
              <button
                onClick={() => setUserRole("traveler")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  userRole === "traveler"
                    ? "bg-purple-500 text-white shadow-lg"
                    : "text-[var(--text-color)] hover:bg-[rgba(255,255,255,0.1)]"
                }`}
              >
                <Plane size={16} className="inline mr-2" />
                Traveler
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-3">
              {filteredNavigation.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[var(--text-color)] transition-all duration-300 hover:text-[var(--primary-color)] hover:bg-[rgba(255,255,255,0.05)]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <IconComponent size={20} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              <Link
                href="/notifications"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[var(--text-color)] transition-all duration-300 hover:text-[var(--primary-color)] hover:bg-[rgba(255,255,255,0.05)]"
                onClick={() => setIsMenuOpen(false)}
              >
                <Bell size={20} />
                <span>Notifications</span>
                <span className="ml-auto h-5 w-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                  3
                </span>
              </Link>

              <Link
                href="/support"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[var(--text-color)] transition-all duration-300 hover:text-[var(--primary-color)] hover:bg-[rgba(255,255,255,0.05)]"
                onClick={() => setIsMenuOpen(false)}
              >
                <MessageCircle size={20} />
                <span>Support</span>
                <span className="ml-auto h-5 w-5 bg-green-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                  2
                </span>
              </Link>

              <Link
                href="/settings"
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[var(--text-color)] transition-all duration-300 hover:text-[var(--primary-color)] hover:bg-[rgba(255,255,255,0.05)]"
                onClick={() => setIsMenuOpen(false)}
              >
                <Settings size={20} />
                <span>Settings</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
