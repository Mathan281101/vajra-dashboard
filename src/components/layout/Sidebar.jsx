import {
  ChevronLeft,
  Users,
  LogOut,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Shield,
  FileText,
  Handshake,
  HelpCircle,
} from "lucide-react";

const Sidebar = ({ className }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768); // Mobile: < 768px
      setIsTablet(width >= 768 && width < 1024); // Tablet: 768px - 1024px
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    // Close sidebar on screen resize to desktop
    return () => {
      window.removeEventListener("resize", checkScreenSize);
      if (window.innerWidth >= 768) {
        setIsMobileOpen(false);
      }
    };
  }, []);

  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileOpen(!isMobileOpen);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  const closeMobileSidebar = () => {
    setIsMobileOpen(false);
  };

  const mainMenuItems = [
    { icon: BarChart3, label: "Dashboard", active: true, slug: "/dashboard" },
    {
      icon: Shield,
      label: "Assets",
      active: false,
      slug: "/assets",
      hasDropdown: true,
    },
    { icon: FileText, label: "Incidents", active: false, slug: "/incidents" },
    { icon: Handshake, label: "Services", active: false, slug: "/services" },
    { icon: Users, label: "Request", active: false, slug: "/request" },
    {
      icon: Users,
      label: "Users",
      active: false,
      slug: "/users",
      hasDropdown: true,
    },
    {
      icon: BarChart3,
      label: "Reports",
      active: false,
      slug: "/reports",
      hasDropdown: true,
    },
  ];

  const bottomMenuItems = [
    { icon: HelpCircle, label: "Contact us", active: false, slug: "/contact" },
    { icon: LogOut, label: "Log Out", active: false, slug: "/logout" },
  ];

  // Mobile overlay for sidebar
  if (isMobile) {
    return (
      <>
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-b-[#2D3748] bg-[#1B2535] px-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2D3748]">
              <span className="text-lg font-bold text-white">V</span>
            </div>
            <span className="text-lg font-bold text-white">Vajra</span>
          </div>
          <button
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
            className="cursor-pointer rounded-lg p-2 text-white hover:bg-[#2D3748]"
          >
            {isMobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </header>

        {/* Mobile Sidebar Overlay */}
        {isMobileOpen && (
          <div
            className="fixed inset-0 z-50 bg-black bg-opacity-50"
            onClick={closeMobileSidebar}
          >
            <div
              className="fixed left-0 top-0 h-full w-64 bg-[#1B2535] shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Sidebar Content */}
              <div className="relative border-b border-b-[#2D3748] px-6 py-5">
                <div className="flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2D3748]">
                    <span className="text-lg font-bold text-white">V</span>
                  </div>
                  <span className="text-lg font-bold text-white">Vajra</span>
                </div>
                <button
                  onClick={closeMobileSidebar}
                  aria-label="Close Sidebar"
                  className="absolute top-6 -right-3 cursor-pointer rounded-full border border-[#2D3748] bg-[#2D3748] p-1.5 text-white hover:bg-[#374151] shadow-sm"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="mt-6 flex-1 px-4">
                <ul className="space-y-1">
                  {mainMenuItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <li key={idx} onClick={closeMobileSidebar}>
                        <a
                          href={item.slug}
                          className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${item.active ? "bg-blue-500/20 text-blue-400" : "text-gray-300 hover:bg-[#2D3748]"}`}
                        >
                          <div className="flex items-center space-x-3">
                            <Icon
                              className={`h-5 w-5 ${item.active ? "text-blue-400" : "text-gray-400"}`}
                            />
                            <span className="font-medium">{item.label}</span>
                          </div>

                          {item.hasDropdown && (
                            <ChevronRight className="h-4 w-4 text-gray-400" />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Bottom Section */}
              <div className="mt-auto border-t border-t-[#2D3748] pt-2">
                <div className="px-4">
                  {bottomMenuItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isLogout = item.label === "Log Out";
                    return (
                      <a
                        key={idx}
                        href={item.slug}
                        onClick={closeMobileSidebar}
                        className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${isLogout ? "text-red-400 hover:text-red-300 hover:bg-red-500/10" : "text-gray-300 hover:bg-[#2D3748]"}`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon
                            className={`h-5 w-5 ${isLogout ? "text-red-400" : "text-gray-400"}`}
                          />
                          <span className="font-medium">{item.label}</span>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="mt-6 border-t border-t-[#2D3748] px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face"
                      alt="User Avatar"
                      className="h-8 w-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-white">
                        Alex Morgan
                      </p>
                      <p className="text-xs text-gray-400">Admin</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Tablet and Desktop Sidebar
  return (
    <aside
      className={`hidden h-screen flex-col border-r border-r-[#2D3748] bg-[#1B2535] md:flex ${
        isTablet && !isCollapsed ? 'w-20' : isCollapsed ? 'w-20' : 'w-64'
      } ${className || ''}`}
    >
      {/* Header with Vajra logo */}
      <div className="relative border-b border-b-[#2D3748] px-6 py-5">
        <div className="flex items-center space-x-3">
          <img
            src="../../../assets/logo.png"
            alt="Vajra Logo"
            className="h-8 w-8 object-contain"
          />
          <span
            className={`text-lg font-bold text-white transition-opacity duration-200 ${
              (isTablet && !isCollapsed) || isCollapsed ? 'hidden opacity-0' : ''
            }`}
          >
            Vajra
          </span>
        </div>
        <button
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
          className="absolute top-6 -right-3 cursor-pointer rounded-full border border-[#2D3748] bg-[#2D3748] p-1.5 text-white hover:bg-[#374151] shadow-sm"
        >
          <ChevronLeft
            className={`h-4 w-4 transition-transform duration-200 ${
              isCollapsed ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="mt-6 flex-1 px-4">
        <ul className="space-y-1">
          {mainMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const shouldCollapseLabels =
              (isTablet && !isCollapsed) || isCollapsed;
            return (
              <li key={idx}>
                <a
                  href={item.slug}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${
                    item.active
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-gray-300 hover:bg-[#2D3748]'
                  }`}
                  title={shouldCollapseLabels ? item.label : ''}
                >
                  <div className="flex items-center space-x-3">
                    <Icon
                      className={`h-5 w-5 ${
                        item.active ? 'text-blue-400' : 'text-gray-400'
                      }`}
                    />
                    <span
                      className={`font-medium transition-opacity duration-200 ${
                        shouldCollapseLabels ? 'hidden opacity-0' : ''
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {item.hasDropdown && !shouldCollapseLabels && (
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto border-t border-t-[#2D3748] pt-2">
        {/* Bottom Menu Items */}
        <div className="px-4">
          {bottomMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isLogout = item.label === 'Log Out';
            const shouldCollapseLabels =
              (isTablet && !isCollapsed) || isCollapsed;
            return (
              <a
                key={idx}
                href={item.slug}
                className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm transition-colors ${
                  isLogout
                    ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10'
                    : 'text-gray-300 hover:bg-[#2D3748]'
                }`}
                title={shouldCollapseLabels ? item.label : ''}
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    className={`h-5 w-5 ${
                      isLogout ? 'text-red-400' : 'text-gray-400'
                    }`}
                  />
                  <span
                    className={`font-medium transition-opacity duration-200 ${
                      shouldCollapseLabels ? 'hidden opacity-0' : ''
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div
          className={`mt-6 border-t border-t-[#2D3748] px-6 py-4 transition-opacity duration-200 ${
            (isTablet && !isCollapsed) || isCollapsed ? 'opacity-0' : ''
          }`}
        >
          <div className="flex items-center space-x-3">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face"
              alt="User Avatar"
              className="h-8 w-8 rounded-full"
            />
            <div
              className={
                (isTablet && !isCollapsed) || isCollapsed ? 'hidden' : ''
              }
            >
              <p className="text-sm font-medium text-white">Alex Morgan</p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;