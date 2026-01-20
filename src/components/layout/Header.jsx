import PropTypes from 'prop-types';
import { Bell, Settings, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-3 gap-3">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">Reports</span>
          <span className="text-gray-400">/</span>
          <span className="text-blue-600 font-medium">Bio Medical</span>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Organization Selector */}
          <select
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-1 sm:flex-none"
            aria-label="Select organization"
          >
            <option>Devi Bio Medical</option>
          </select>

          {/* Location Selector */}
          <select
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-1 sm:flex-none"
            aria-label="Select location"
          >
            <option>Vijayanagar</option>
          </select>

          {/* Icons - Hidden on small mobile */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="User profile"
            >
              <User className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {};
